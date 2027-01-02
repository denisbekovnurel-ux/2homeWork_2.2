import styles from './HeroBlock.module.css';
import Button from '../Button/Button';
import CoffeeArt from '../CoffeeArt/CoffeeArt';

function HeroBlock({ title, subtitle, primaryText, secondaryText, onOrder, onMenu }) {
  return (
    <section className={styles.hero} id="top">
      <div className={styles.content}>
        <p className={styles.eyebrow}><span /> Кофейня и обжарка · Бишкек</p>
        <h1 className={styles.title}>{title}</h1>
        <p className={styles.subtitle}>{subtitle}</p>
        <div className={styles.actions}>
          <Button text={primaryText} onClick={onOrder} />
          <Button text={secondaryText} variant="secondary" onClick={onMenu} />
        </div>
      </div>
      <div className={styles.visual} aria-hidden="true">
        <div className={styles.art}><CoffeeArt /></div>
        <span className={styles.caption}>ТУНДУК · СВЕЖАЯ ОБЖАРКА</span>
      </div>
    </section>
  );
}

export default HeroBlock;
