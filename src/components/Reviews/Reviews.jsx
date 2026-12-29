import { useEffect, useState } from 'react';
import Button from '../Button/Button';
import ReviewCard from './ReviewCard';
import ReviewModal from './ReviewModal';
import { addReview, getReviews } from './api';
import styles from './Reviews.module.css';

function Reviews() {
  const [reviews, setReviews] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState('');
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    getReviews()
      .then(setReviews)
      .catch(() => setError('Не удалось загрузить отзывы'))
      .finally(() => setIsLoading(false));
  }, []);

  const handleAdd = async (review) => {
    const created = await addReview(review);
    setReviews((prev) => [...prev, created]);
    setError('');
  };

  return (
    <section className={styles.reviews} id="reviews">
      <div className={styles.header}>
        <h2 className={styles.title}>Отзывы</h2>
        <Button text="Оставить отзыв" onClick={() => setIsOpen(true)} />
      </div>

      {isLoading && <p>Загрузка...</p>}
      {error && <p>{error}</p>}

      <div className={styles.grid}>
        {reviews.map((review) => (
          <ReviewCard key={review.id} name={review.name} text={review.text} />
        ))}
      </div>

      {isOpen && <ReviewModal onClose={() => setIsOpen(false)} onSubmit={handleAdd} />}
    </section>
  );
}

export default Reviews;
