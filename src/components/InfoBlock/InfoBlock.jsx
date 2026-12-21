import './InfoBlock.css';

function InfoBlock({ id, title, text, items }) {
  return (
    <section className="info" id={id}>
      <div className="info__intro">
        <h2 className="info__title">{title}</h2>
        <p className="info__text">{text}</p>
      </div>
      <ul className="info__list">
        {items.map((item) => (
          <li className="info__item" key={item.title}>
            <h3 className="info__item-title">{item.title}</h3>
            <p className="info__item-text">{item.text}</p>
          </li>
        ))}
      </ul>
    </section>
  );
}

export default InfoBlock;
