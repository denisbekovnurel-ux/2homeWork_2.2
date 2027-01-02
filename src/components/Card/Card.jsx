import { Link } from 'react-router-dom';
import styles from './Card.module.css';
import Button from '../Button/Button';
import CoffeeArt from '../CoffeeArt/CoffeeArt';

function Card({ title, description, price, buttonText, onOrder, detailPath, variant = 'latte' }) {
  return (
    <article className={styles.card}>
      <div className={`${styles.illustration} ${styles[variant]}`} aria-hidden="true">
        <CoffeeArt variant={variant} />
      </div>
      <div className={styles.body}>
        <h3 className={styles.title}>
          {detailPath ? <Link className={styles.detailLink} to={detailPath}>{title}</Link> : title}
        </h3>
        <p className={styles.description}>{description}</p>
        <div className={styles.footer}>
          <span className={styles.price}>{price} сом</span>
          <Button text={buttonText} onClick={onOrder} />
        </div>
      </div>
    </article>
  );
}

export default Card;
