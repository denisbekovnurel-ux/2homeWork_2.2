import styles from './HeroBlock.module.css';
import Button from '../Button/Button';

function HeroBlock({ title, subtitle, primaryText, secondaryText, onOrder }) {
  return (
    <section className={styles.hero} id="top">
      <div className={styles.content}>
        <h1 className={styles.title}>{title}</h1>
        <p className={styles.subtitle}>{subtitle}</p>
        <div className={styles.actions}>
          <Button text={primaryText} variant="primary" onClick={onOrder} />
          <Button text={secondaryText} variant="secondary" />
        </div>
      </div>

      <div className={styles.visual} aria-hidden="true">
        <div className={styles.bean}></div>
      </div>
    </section>
  );
}

export default HeroBlock;
