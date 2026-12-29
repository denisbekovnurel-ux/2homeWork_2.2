import styles from './MenuBlock.module.css';
import Card from '../Card/Card';

function MenuBlock({ title, items, buttonText, onOrder }) {
  return (
    <section className={styles.menu} id="menu">
      <h2 className={styles.title}>{title}</h2>

      <div className={styles.grid}>
        {items.map((item) => (
          <Card
            key={item.id}
            title={item.title}
            description={item.description}
            price={item.price}
            buttonText={buttonText}
            onOrder={() => onOrder(item)}
          />
        ))}
      </div>
    </section>
  );
}

export default MenuBlock;
