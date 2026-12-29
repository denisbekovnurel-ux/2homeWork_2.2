import styles from './Button.module.css';

function Button({ text, variant = 'primary', onClick }) {
  return (
    <button className={`${styles.btn} ${styles[variant]}`} type="button" onClick={onClick}>
      {text}
    </button>
  );
}

export default Button;
