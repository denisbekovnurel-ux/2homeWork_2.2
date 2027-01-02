import { useLayoutEffect, useRef } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import styles from './Header.module.css';
import Button from '../Button/Button';

function Header({ logo, links, buttonText, onOrder }) {
  const navRef = useRef(null);
  const indicatorRef = useRef(null);
  const { pathname } = useLocation();

  useLayoutEffect(() => {
    const nav = navRef.current;
    const indicator = indicatorRef.current;

    const updateIndicator = () => {
      const active = nav.querySelector('[aria-current="page"]');
      if (!active) {
        indicator.style.visibility = 'hidden';
        return;
      }
      indicator.style.visibility = 'visible';
      indicator.style.width = `${active.offsetWidth}px`;
      indicator.style.height = `${active.offsetHeight}px`;
      indicator.style.transform = `translate(${active.offsetLeft}px, ${active.offsetTop}px)`;
    };

    updateIndicator();
    const frame = requestAnimationFrame(() => {
      indicator.dataset.ready = 'true';
    });
    const observer = new ResizeObserver(updateIndicator);
    observer.observe(nav);
    nav.querySelectorAll('a').forEach((link) => observer.observe(link));
    return () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
    };
  }, [pathname]);

  return (
    <header className={styles.header}>
      <Link className={styles.logo} to="/" aria-label={`${logo} — главная`}>
        <span className={styles.mark} aria-hidden="true">Т</span>
        {logo}
      </Link>
      <nav ref={navRef} className={styles.nav} aria-label="Основная навигация">
        <span ref={indicatorRef} className={styles.indicator} aria-hidden="true" />
        {links.map((link) => (
          <NavLink key={link.href} className={styles.link} to={link.href} end={link.href === '/'}>
            {link.label}
          </NavLink>
        ))}
      </nav>
      <div className={styles.order}>
        <Button text={buttonText} onClick={onOrder} />
      </div>
    </header>
  );
}

export default Header;
