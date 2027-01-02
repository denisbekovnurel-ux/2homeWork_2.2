import process from 'node:process';
import { spawn } from 'node:child_process';
import { fileURLToPath } from 'node:url';
import react from '@vitejs/plugin-react';
import { defineConfig } from 'vite';

const apiUrl = 'http://127.0.0.1:3001';
const proxy = { '/api': { target: apiUrl, rewrite: (path) => path.slice(4) } };

async function isApiReady() {
  try {
    const response = await fetch(`${apiUrl}/menu`, { signal: AbortSignal.timeout(700) });
    return response.ok && Array.isArray(await response.json());
  } catch {
    return false;
  }
}

async function startApi(server) {
  if (await isApiReady()) return;

  const bin = fileURLToPath(new URL('./node_modules/json-server/lib/bin.js', import.meta.url));
  const db = fileURLToPath(new URL('./db.json', import.meta.url));
  const child = spawn(process.execPath, [bin, db, '--port', '3001', '--host', '127.0.0.1'], {
    stdio: 'inherit',
    windowsHide: true,
  });
  let startError;
  child.on('error', (error) => { startError = error; });
  const stop = () => { if (!child.killed) child.kill(); };
  process.once('exit', stop);
  server.httpServer?.once('close', () => {
    process.removeListener('exit', stop);
    stop();
  });

  for (let attempt = 0; attempt < 40; attempt += 1) {
    if (await isApiReady()) return;
    if (startError || child.exitCode !== null) break;
    await new Promise((resolve) => setTimeout(resolve, 150));
  }
  stop();
  process.removeListener('exit', stop);
  throw new Error('Не удалось запустить json-server на порту 3001. Проверь вывод терминала.');
}

function localApi() {
  return {
    name: 'local-api',
    configureServer: startApi,
    configurePreviewServer: startApi,
  };
}

export default defineConfig({
  devtools: { apply: 'serve' },
  plugins: [react(), localApi()],
  server: { proxy },
  preview: { proxy },
});
