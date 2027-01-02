import { useCallback, useState } from 'react';
import { Link } from 'react-router-dom';
import { createPortal } from 'react-dom';
import { createOrder } from '../../api/orders';
import useDialog from '../../hooks/useDialog';
import styles from './Modal.module.css';

function Modal({ cart, onClose, onChangeQuantity, onOrdered }) {
  const [step, setStep] = useState('cart');
  const [name, setName] = useState('');
  const [error, setError] = useState('');
  const [isSending, setIsSending] = useState(false);
  const [orderId, setOrderId] = useState('');
  const close = useCallback(() => {
    if (!isSending) onClose();
  }, [isSending, onClose]);
  const dialogRef = useDialog(close);
  const total = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);

  const submitOrder = async (event) => {
    event.preventDefault();
    if (isSending) return;
    if (name.trim().length < 2) {
      setError('Введите имя, минимум 2 символа.');
      return;
    }
    setError('');
    setIsSending(true);
    try {
      const order = await createOrder({
        name: name.trim(),
        items: cart.map(({ id, title, price, quantity }) => ({ id, title, price, quantity })),
        total,
        status: 'new',
        createdAt: new Date().toISOString(),
      });
      setOrderId(order.id);
      setStep('success');
      onOrdered();
    } catch {
      setError('Не удалось отправить заказ. Проверьте соединение и попробуйте ещё раз.');
    } finally {
      setIsSending(false);
    }
  };

  return createPortal(
    <div className={styles.overlay} onClick={close}>
      <div
        className={styles.window}
        ref={dialogRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby="modal-title"
        onClick={(event) => event.stopPropagation()}
      >
        <button className={styles.close} type="button" onClick={close} disabled={isSending} aria-label="Закрыть">×</button>
        {step === 'success' ? (
          <>
            <h2 className={styles.title} id="modal-title">Заказ принят</h2>
            <p role="status">Ваш заказ сохранён. Номер заказа: {orderId}.</p>
            <button className={styles.call} type="button" onClick={close}>Готово</button>
          </>
        ) : step === 'checkout' ? (
          <>
            <h2 className={styles.title} id="modal-title">Оформление</h2>
            <p className={styles.description}>Укажите имя для заказа. Итоговая сумма {total} сом.</p>
            <form className={styles.checkout} onSubmit={submitOrder}>
              <label>
                Ваше имя
                <input value={name} onChange={(event) => { setName(event.target.value); setError(''); }} autoComplete="given-name" required minLength={2} />
              </label>
              {error && <p className={styles.error} role="alert">{error}</p>}
              <button className={styles.call} type="submit" disabled={isSending}>
                {isSending ? 'Отправляем...' : 'Подтвердить заказ'}
              </button>
              <button className={styles.browse} type="button" disabled={isSending} onClick={() => { setError(''); setStep('cart'); }}>
                Назад к заказу
              </button>
            </form>
          </>
        ) : (
          <>
            <h2 className={styles.title} id="modal-title">Ваш заказ</h2>
            {cart.length === 0 ? (
              <p className={styles.description}>Заказ пока пуст. Выберите напиток в меню.</p>
            ) : (
              <>
                <ul className={styles.items}>
                  {cart.map((item) => (
                    <li className={styles.item} key={item.id}>
                      <div>
                        <strong>{item.title}</strong>
                        <div className={styles.unitPrice}>{item.price} сом за шт.</div>
                      </div>
                      <div className={styles.quantity}>
                        <button type="button" aria-label={`Уменьшить количество: ${item.title}`} onClick={() => onChangeQuantity(item.id, -1)}>−</button>
                        <span>{item.quantity}</span>
                        <button type="button" aria-label={`Увеличить количество: ${item.title}`} onClick={() => onChangeQuantity(item.id, 1)}>+</button>
                      </div>
                    </li>
                  ))}
                </ul>
                <p className={styles.total}>Итого <strong>{total} сом</strong></p>
                <button className={styles.call} type="button" onClick={() => setStep('checkout')}>Оформить заказ</button>
              </>
            )}
            <Link className={styles.browse} to="/menu" onClick={close}>
              {cart.length ? 'Продолжить выбор' : 'Перейти в меню'}
            </Link>
          </>
        )}
      </div>
    </div>,
    document.body
  );
}

export default Modal;
