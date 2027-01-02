import { useEffect, useState } from 'react';
import { getMenu } from '../api/menu';
import MenuBlock from '../components/MenuBlock/MenuBlock';
import styles from './Pages.module.css';

function MenuPage({ onOrder }) {
  const [items, setItems] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState('');
  const [attempt, setAttempt] = useState(0);

  useEffect(() => {
    let active = true;
    getMenu()
      .then((data) => { if (active) setItems(data); })
      .catch(() => { if (active) setError('Не удалось загрузить меню. Попробуй ещё раз.'); })
      .finally(() => { if (active) setIsLoading(false); });
    return () => { active = false; };
  }, [attempt]);

  const retry = () => {
    setError('');
    setIsLoading(true);
    setAttempt((previous) => previous + 1);
  };

  if (isLoading) return <p className={styles.state} role="status">Загрузка меню...</p>;
  if (error) return (
    <div className={styles.state} role="alert">
      <p>{error}</p>
      <button className={styles.retry} onClick={retry}>Повторить</button>
    </div>
  );
  if (!items.length) return <p className={styles.state}>Меню пока пусто.</p>;
  return <MenuBlock title="Меню" items={items} buttonText="Добавить" onOrder={onOrder} />;
}

export default MenuPage;
