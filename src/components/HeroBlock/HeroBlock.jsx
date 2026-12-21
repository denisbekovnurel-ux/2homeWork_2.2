import './HeroBlock.css';
import Button from '../Button/Button';

function HeroBlock({ title, subtitle, primaryAction, secondaryAction }) {
  return (
    <section className="hero" id="top">
      <div className="hero__content">
        <h1 className="hero__title">{title}</h1>
        <p className="hero__subtitle">{subtitle}</p>
        <div className="hero__actions">
          <Button href={primaryAction.href}>{primaryAction.label}</Button>
          <Button variant="secondary" href={secondaryAction.href}>{secondaryAction.label}</Button>
        </div>
      </div>
      <div className="hero__visual" aria-hidden="true">
        <div className="hero__bean"></div>
      </div>
    </section>
  );
}

export default HeroBlock;
