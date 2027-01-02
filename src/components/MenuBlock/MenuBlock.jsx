import { useState } from 'react';
import styles from './MenuBlock.module.css';
import Card from '../Card/Card';

const variants = {
  '1': 'espresso',
  '4': 'iced',
  '5': 'cocoa',
  '6': 'beans',
};

const categories = ['Все', 'Кофе', 'Какао', 'Зерно'];

function getCategory(item) {
  const title = item.title.toLowerCase();
  if (title.includes('какао')) return 'Какао';
  if (title.includes('зерно')) return 'Зерно';
  return 'Кофе';
}

function MenuBlock({ title, items, buttonText, onOrder }) {
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('Все');
  const query = search.trim().toLowerCase();
  const visible = items.filter((item) => {
    const matchesCategory = category === 'Все' || getCategory(item) === category;
    const matchesSearch = item.title.toLowerCase().includes(query);
    return matchesCategory && matchesSearch;
  });

  const reset = () => {
    setSearch('');
    setCategory('Все');
  };

  return (
    <section className={styles.menu} id="menu">
      <div className={styles.heading}>
        <p className={styles.eyebrow}>Кофейня «Тундук»</p>
        <h1 className={styles.title}>{title}</h1>
        <p className={styles.subtitle}>Кофе, какао и зерно для дома.</p>
      </div>
      <div className={styles.tools}>
        <label className={styles.search}>
          <span>Поиск по меню</span>
          <input type="search" placeholder="Например, латте" value={search} onChange={(event) => setSearch(event.target.value)} />
        </label>
        <div className={styles.filters} aria-label="Категории">
          {categories.map((name) => (
            <button key={name} type="button" aria-pressed={category === name} onClick={() => setCategory(name)}>
              {name}
            </button>
          ))}
        </div>
      </div>
      <p className={styles.count} role="status">Найдено позиций: {visible.length}</p>
      {visible.length ? (
        <div className={styles.grid}>
          {visible.map((item) => (
            <Card
              key={item.id}
              detailPath={`/menu/${item.id}`}
              variant={variants[item.id] || 'latte'}
              title={item.title}
              description={item.description}
              price={item.price}
              buttonText={buttonText}
              onOrder={() => onOrder(item)}
            />
          ))}
        </div>
      ) : (
        <div className={styles.empty}>
          <h2>Ничего не найдено</h2>
          <p>Попробуйте другое название или выберите все категории.</p>
          <button type="button" onClick={reset}>Сбросить поиск</button>
        </div>
      )}
    </section>
  );
}

export default MenuBlock;
