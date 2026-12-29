import { createPortal } from 'react-dom';
import styles from './Modal.module.css';

function Modal({ product, phone, onClose }) {
  return createPortal(
    <div className={styles.overlay} onClick={onClose}>
      <div
        className={styles.window}
        role="dialog"
        aria-modal="true"
        aria-labelledby="modal-title"
        onClick={(e) => e.stopPropagation()}
      >
        <button className={styles.close} type="button" onClick={onClose} aria-label="Закрыть">
          ×
        </button>

        <h2 className={styles.title} id="modal-title">
          {product ? product.title : 'Заказ в «Тундуке»'}
        </h2>

        {product ? (
          <>
            <p>{product.description}</p>
            <p className={styles.price}>{product.price} сом</p>
          </>
        ) : (
          <p>
            Выберите напиток или зерно в{' '}
            <a href="#menu" onClick={onClose}>меню</a>.
          </p>
        )}

        <p>Чтобы оформить заказ, позвоните нам:</p>
        <a className={styles.phone} href={`tel:${phone.replaceAll(' ', '')}`}>{phone}</a>
      </div>
    </div>,
    document.body
  );
}

export default Modal;
