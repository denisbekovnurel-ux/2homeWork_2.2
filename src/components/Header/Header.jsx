import styles from './Header.module.css';
import Button from '../Button/Button';

function Header({ logo, links, buttonText, onOrder }) {
  return (
    <header className={styles.header}>
      <a className={styles.logo} href="#top">
        {logo}
      </a>

      <nav className={styles.nav}>
        {links.map((link) => (
          <a key={link.href} className={styles.link} href={link.href}>
            {link.label}
          </a>
        ))}
      </nav>

      <Button text={buttonText} variant="primary" onClick={onOrder} />
    </header>
  );
}

export default Header;
