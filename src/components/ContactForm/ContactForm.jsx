import { useState } from 'react';
import styles from './ContactForm.module.css';

const emptyForm = { name: '', email: '', message: '' };

const fields = [
  { name: 'name', label: 'Имя', type: 'text' },
  { name: 'email', label: 'Почта', type: 'email' },
  { name: 'message', label: 'Сообщение' },
];

function validate({ name, email, message }) {
  const errors = {};

  if (name.trim().length < 2) errors.name = 'Введите имя, минимум 2 символа';
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
    errors.email = 'Введите почту в формате name@mail.com';
  }
  if (message.trim().length < 10) errors.message = 'Напишите минимум 10 символов';

  return errors;
}

function ContactForm() {
  const [form, setForm] = useState(emptyForm);
  const [errors, setErrors] = useState({});
  const [isSent, setIsSent] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm({ ...form, [name]: value });
    setErrors({ ...errors, [name]: '' });
    setIsSent(false);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const newErrors = validate(form);
    setErrors(newErrors);

    if (Object.keys(newErrors).length > 0) return;

    console.log('Данные формы:', form);
    setForm(emptyForm);
    setIsSent(true);
  };

  return (
    <section className={styles.section} id="feedback">
      <h2 className={styles.title}>Напишите нам</h2>

      <form className={styles.form} onSubmit={handleSubmit} noValidate>
        {fields.map(({ name, label, type }) => {
          const Field = type ? 'input' : 'textarea';

          return (
            <label key={name} className={styles.label}>
              {label}
              <Field
                className={`${styles.input} ${errors[name] ? styles.invalid : ''}`}
                aria-invalid={Boolean(errors[name])}
                aria-describedby={errors[name] ? `error-${name}` : undefined}
                name={name}
                type={type}
                rows={type ? undefined : 5}
                value={form[name]}
                onChange={handleChange}
              />
              {errors[name] && <span id={`error-${name}`} className={styles.error}>{errors[name]}</span>}
            </label>
          );
        })}

        <button className={styles.submit} type="submit">Отправить</button>
        {isSent && <p role="status">Форма заполнена верно. Спасибо!</p>}
      </form>
    </section>
  );
}

export default ContactForm;
