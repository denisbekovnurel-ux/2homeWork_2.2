import './Header.css';
import Button from '../Button/Button';

function Header({ logo, links, buttonLabel, buttonHref }) {
  return (
    <header className="header">
      <a className="header__logo" href="#top">{logo}</a>
      <nav className="header__nav" aria-label="Основная навигация">
        {links.map(({ label, href }) => (
          <a key={href} className="header__link" href={href}>{label}</a>
        ))}
      </nav>
      <Button href={buttonHref}>{buttonLabel}</Button>
    </header>
  );
}

export default Header;
