import styles from './Footer.module.css';

function Footer({ name, description, address, phone }) {
  return (
    <footer className={styles.footer} id="contacts">
      <div>
        <p className={styles.name}>{name}</p>
        <p className={styles.text}>{description}</p>
      </div>

      <div>
        <p className={styles.text}>{address}</p>
        <p className={styles.text}>{phone}</p>
      </div>

      <p className={styles.copy}>© 2026 {name}. Все права защищены.</p>
    </footer>
  );
}

export default Footer;
