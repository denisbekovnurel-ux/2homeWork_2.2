import { useId } from 'react';

function CoffeeArt({ variant = 'latte' }) {
  const id = useId().replaceAll(':', '');
  const dark = variant === 'espresso';
  const cocoa = variant === 'cocoa';
  if (variant === 'beans') {
    return (
      <svg viewBox="0 0 360 330" aria-hidden="true">
        <g fill="#70442a" stroke="#492a1a" strokeWidth="4">
          <ellipse cx="125" cy="158" rx="39" ry="65" transform="rotate(-38 125 158)" />
          <ellipse cx="224" cy="135" rx="38" ry="62" transform="rotate(32 224 135)" />
          <ellipse cx="194" cy="225" rx="34" ry="55" transform="rotate(65 194 225)" />
        </g>
        <g stroke="#c5905e" strokeWidth="5" strokeLinecap="round">
          <path d="M91 111 Q140 150 158 204" />
          <path d="M252 85 Q212 125 195 184" />
          <path d="M148 245 Q188 214 240 206" />
        </g>
      </svg>
    );
  }
  if (variant === 'iced') {
    return (
      <svg viewBox="0 0 360 330" aria-hidden="true">
        <g transform="rotate(12 180 165)">
          <path d="M111 72 L126 261 Q180 283 234 261 L249 72Z" fill="#f5e8d0" stroke="#c6a980" strokeWidth="5" />
          <path d="M119 120 L132 252 Q180 273 228 252 L241 120Z" fill="#c58a53" />
          <path d="M125 185 Q158 162 189 192 T233 178 L228 252 Q180 273 132 252Z" fill="#ead4ae" />
          <ellipse cx="180" cy="74" rx="69" ry="20" fill="#ab713e" stroke="#f5e8d0" strokeWidth="6" />
          <g fill="#e9d5af" stroke="#f6e6c6" strokeWidth="3">
            <rect x="133" y="66" width="30" height="28" rx="6" transform="rotate(-15 148 80)" />
            <rect x="171" y="71" width="31" height="30" rx="6" transform="rotate(18 186 86)" />
            <rect x="204" y="65" width="24" height="25" rx="5" transform="rotate(-12 216 77)" />
          </g>
        </g>
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 360 330" fill="none" aria-hidden="true">
      <defs>
        <radialGradient id={`${id}-plate`} cx="35%" cy="28%" r="75%">
          <stop stopColor="#f9e5be" />
          <stop offset="0.7" stopColor="#d9ad76" />
          <stop offset="1" stopColor="#a7784d" />
        </radialGradient>
        <radialGradient id={`${id}-coffee`} cx="38%" cy="30%" r="72%">
          <stop stopColor={dark ? '#77421e' : cocoa ? '#89502c' : '#d89a52'} />
          <stop offset="0.68" stopColor={dark ? '#492714' : '#ae642d'} />
          <stop offset="1" stopColor="#603317" />
        </radialGradient>
        <linearGradient id={`${id}-cup`} x1="0" y1="0" x2="1" y2="1">
          <stop stopColor="#fffdf3" />
          <stop offset="1" stopColor="#d6c6a5" />
        </linearGradient>
      </defs>
      <g transform="rotate(-22 180 165)">
        <ellipse cx="178" cy="180" rx="139" ry="130" fill="#10281f" opacity=".22" />
        <ellipse cx="174" cy="163" rx="136" ry="129" fill={`url(#${id}-plate)`} />
        <ellipse cx="174" cy="163" rx="122" ry="115" stroke="#f9e3ba" strokeWidth="2" opacity=".65" />
        <rect x="261" y="135" width="65" height="48" rx="23" fill="#c9b793" />
        <rect x="260" y="129" width="64" height="47" rx="23" fill="#f5ebd4" />
        <rect x="279" y="140" width="32" height="24" rx="12" fill="#bd9d70" />
        <circle cx="173" cy="166" r="104" fill="#a48b68" opacity=".55" />
        <circle cx="171" cy="158" r="104" fill={`url(#${id}-cup)`} />
        <circle cx="171" cy="158" r="91" fill="#c5a578" />
        <circle cx="171" cy="158" r="87" fill={`url(#${id}-coffee)`} />
        <circle cx="171" cy="158" r="82" stroke="#f3bd72" strokeWidth="2" opacity=".55" />
        {dark ? (
          <g fill="#d89b50" opacity=".7">
            <ellipse cx="143" cy="128" rx="18" ry="5" transform="rotate(-30 143 128)" />
            <circle cx="197" cy="184" r="5" />
            <circle cx="209" cy="173" r="3" />
          </g>
        ) : (
          <g fill="#f5dfb0">
            <path d="M170 215 C153 201 124 190 118 169 C113 148 133 139 153 148 C135 145 127 156 136 169 C143 180 159 185 170 198 C184 185 199 178 207 166 C216 151 205 143 189 147 C211 135 229 151 220 173 C211 193 184 204 170 215Z" />
            <path d="M170 191 C154 180 135 170 137 156 C139 145 151 147 164 158 C156 145 158 132 170 125 C182 133 185 146 176 158 C190 146 202 146 204 157 C206 172 185 181 170 191Z" />
            <path d="M170 149 C156 136 146 121 154 112 C161 104 169 113 171 119 C175 108 185 105 191 113 C199 125 183 140 170 149Z" />
            <path d="M167 207 Q173 181 170 153 Q179 184 174 213Z" />
          </g>
        )}
      </g>
    </svg>
  );
}

export default CoffeeArt;
