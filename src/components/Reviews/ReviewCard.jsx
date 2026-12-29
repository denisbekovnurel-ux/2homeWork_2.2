import styles from './ReviewCard.module.css';

function ReviewCard({ name, text }) {
  return (
    <article className={styles.card}>
      <p className={styles.text}>{text}</p>
      <h3 className={styles.name}>{name}</h3>
    </article>
  );
}

export default ReviewCard;
