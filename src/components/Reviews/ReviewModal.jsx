import useDialog from '../../hooks/useDialog';
import { useState } from 'react';
import { createPortal } from 'react-dom';
import styles from './ReviewModal.module.css';

function ReviewModal({ onClose, onSubmit }) {
  const dialogRef = useDialog(onClose);
  const [form, setForm] = useState({ name: '', text: '' });
  const [errors, setErrors] = useState({});
  const [isSending, setIsSending] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm({ ...form, [name]: value });
    setErrors({ ...errors, [name]: '' });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const review = { name: form.name.trim(), text: form.text.trim() };
    const newErrors = {};
    if (review.name.length < 2) newErrors.name = 'Введите имя, минимум 2 символа';
    if (review.text.length < 10) newErrors.text = 'Напишите минимум 10 символов';
    setErrors(newErrors);
    if (Object.keys(newErrors).length > 0) return;

    setIsSending(true);
    try {
      await onSubmit(review);
      onClose();
    } catch {
      setErrors({ server: 'Не удалось отправить. Проверьте, запущен ли сервер.' });
      setIsSending(false);
    }
  };

  return createPortal(
    <div className={styles.overlay} onClick={onClose}>
      <div className={styles.window} ref={dialogRef} role="dialog" aria-modal="true" aria-labelledby="review-title" onClick={(e) => e.stopPropagation()}>
        <button className={styles.close} type="button" onClick={onClose} aria-label="Закрыть">×</button>

        <form className={styles.form} onSubmit={handleSubmit} noValidate>
          <h2 id="review-title" className={styles.title}>Ваш отзыв</h2>

          <label className={styles.label}>
            Имя
            <input className={styles.input} name="name" value={form.name} onChange={handleChange} />
            {errors.name && <span className={styles.error}>{errors.name}</span>}
          </label>

          <label className={styles.label}>
            Текст отзыва
            <textarea className={styles.input} name="text" rows={4} value={form.text} onChange={handleChange} />
            {errors.text && <span className={styles.error}>{errors.text}</span>}
          </label>

          {errors.server && <p className={styles.error}>{errors.server}</p>}

          <button className={styles.submit} type="submit" disabled={isSending}>
            {isSending ? 'Отправляем...' : 'Отправить'}
          </button>
        </form>
      </div>
    </div>,
    document.body
  );
}

export default ReviewModal;
