import ContactForm from '../components/ContactForm/ContactForm';
import styles from './Pages.module.css';

function ContactsPage({ phone }) {
  return (
    <>
      <section className={styles.page}>
        <h1>Контакты</h1>
        <p>Бишкек, ул. Токтогула, 100</p>
        <a href={`tel:${phone.replaceAll(' ', '')}`}>{phone}</a>
      </section>
      <ContactForm />
    </>
  );
}

export default ContactsPage;
