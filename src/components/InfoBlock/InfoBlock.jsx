import styles from './InfoBlock.module.css';

function InfoBlock({ title, text, items }) {
  return (
    <section className={styles.info} id="about">
      <div>
        <h2 className={styles.title}>{title}</h2>
        <p className={styles.text}>{text}</p>
      </div>

      <ul className={styles.list}>
        {items.map((item) => (
          <li key={item.title} className={styles.item}>
            <h3 className={styles.itemTitle}>{item.title}</h3>
            <p className={styles.itemText}>{item.text}</p>
          </li>
        ))}
      </ul>
    </section>
  );
}

export default InfoBlock;
