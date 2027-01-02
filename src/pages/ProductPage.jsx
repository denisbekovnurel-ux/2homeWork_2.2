import CoffeeArt from '../components/CoffeeArt/CoffeeArt';
import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { getProduct } from '../api/menu';
import Button from '../components/Button/Button';
import styles from './Pages.module.css';

function ProductPage({ onOrder }) {
  const { id } = useParams();
  return <ProductDetails key={id} id={id} onOrder={onOrder} />;
}

function ProductDetails({ id, onOrder }) {
  const [product, setProduct] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    let isActive = true;

    getProduct(id)
      .then((data) => {
        if (isActive) setProduct(data);
      })
      .catch((error) => {
        if (isActive) {
          setError(error.message === '404' ? 'Напиток не найден.' : 'Не удалось загрузить напиток.');
        }
      })
      .finally(() => {
        if (isActive) setIsLoading(false);
      });

    return () => { isActive = false; };
  }, [id]);

  return (
    <section className={styles.page}>
      <Link to="/menu">← Назад в меню</Link>
      {isLoading && <p>Загрузка...</p>}
      {error && <p role="alert">{error}</p>}
      {!isLoading && !error && product && (
        <>
          <div className={styles.details}>
            <div className={styles.art}>
              <CoffeeArt variant={{ '1': 'espresso', '4': 'iced', '5': 'cocoa', '6': 'beans' }[id] || 'latte'} />
            </div>
            <div>
              <h1>{product.title}</h1>
              <p>{product.description}</p>
              <p className={styles.price}>{product.price} сом</p>
              <Button text="Добавить в заказ" onClick={() => onOrder(product)} />
            </div>
          </div>
        </>
      )}
    </section>
  );
}

export default ProductPage;
