import styles from './Card.module.css';
import Button from '../Button/Button';

function Card({ title, description, price, buttonText }) {
  return (
    <article className={styles.card}>
      <h3 className={styles.title}>{title}</h3>
      <p className={styles.description}>{description}</p>

      <div className={styles.footer}>
        <span className={styles.price}>{price} сом</span>
        <Button text={buttonText} variant="primary" />
      </div>
    </article>
  );
}

export default Card;
