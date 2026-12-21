import styles from './Button.module.css';

function Button({ text, variant = 'primary' }) {
  return (
    <button className={`${styles.btn} ${styles[variant]}`} type="button">
      {text}
    </button>
  );
}

export default Button;
