import './Footer.css';

function Footer({ name, description, address, phone, year }) {
  const phoneHref = `tel:${phone.replace(/[^+\d]/g, '')}`;

  return (
    <footer className="footer" id="contacts">
      <div className="footer__col">
        <p className="footer__name">{name}</p>
        <p className="footer__text">{description}</p>
      </div>
      <div className="footer__col">
        <p className="footer__text">{address}</p>
        <a className="footer__text" href={phoneHref}>{phone}</a>
      </div>
      <p className="footer__copy">© {year} {name}. Все права защищены.</p>
    </footer>
  );
}

export default Footer;
