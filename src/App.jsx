import { useState } from 'react';
import Modal from './components/Modal/Modal';
import Header from './components/Header/Header';
import HeroBlock from './components/HeroBlock/HeroBlock';
import InfoBlock from './components/InfoBlock/InfoBlock';
import MenuBlock from './components/MenuBlock/MenuBlock';
import Footer from './components/Footer/Footer';
import ContactForm from './components/ContactForm/ContactForm';
import Reviews from './components/Reviews/Reviews';

const navLinks = [
  { label: 'О нас', href: '#about' },
  { label: 'Меню', href: '#menu' },
  { label: 'Контакты', href: '#contacts' },
];

const infoItems = [
  {
    title: 'Свежая обжарка',
    text: 'Каждый пакет подписан датой обжарки. Старше 14 дней не продаём.',
  },
  {
    title: 'Прямые поставки',
    text: 'Работаем с небольшими фермами в Эфиопии и Колумбии, без посредников.',
  },
  {
    title: 'Бариста объяснит',
    text: 'Не знаете, что выбрать? Расскажем про вкус простыми словами и подберём под ваш способ заваривания.',
  },
];

const menuItems = [
  { id: 1, title: 'Эспрессо', description: 'Плотный, с шоколадной горчинкой. Двойная порция 36 мл.', price: 120 },
  { id: 2, title: 'Флэт уайт', description: 'Двойной эспрессо и бархатное молоко. Для тех, кто любит кофе покрепче.', price: 190 },
  { id: 3, title: 'V60 Эфиопия', description: 'Фильтр с ягодным вкусом и лёгким телом. Готовим 4 минуты.', price: 220 },
  { id: 4, title: 'Айс-латте', description: 'Эспрессо, холодное молоко и лёд. Без сиропа, сладость от самого молока.', price: 210 },
  { id: 5, title: 'Какао', description: 'Тёмный шоколад на молоке, без порошка. Подаём с зефиром.', price: 170 },
  { id: 6, title: 'Зерно Колумбия, 250 г', description: 'Орех и карамель. Обжарка под фильтр и эспрессо, дата на пакете.', price: 650 },
];

function App() {
  const [isOpen, setIsOpen] = useState(false);
  const [product, setProduct] = useState(null);
  const phone = '+996 555 00 00 00';

  const openModal = (item = null) => {
    setProduct(item);
    setIsOpen(true);
  };

  const closeModal = () => setIsOpen(false);

  return (
    <>
      <Header logo="Тундук" links={navLinks} buttonText="Заказать" onOrder={() => openModal()} />

      <main>
        <HeroBlock
          title="Кофе, который обжарили вчера"
          subtitle="Небольшая обжарка в центре Бишкека. Зерно берём у фермеров напрямую, жарим партиями по 5 кг, и заваривает у нас тот, кто эту партию жарил."
          primaryText="Заказать"
          secondaryText="Смотреть меню"
          onOrder={() => openModal()}
        />
        <InfoBlock
          title="Почему к нам возвращаются"
          text="Мы не гонимся за размером. Одна обжарочная машина, шесть столиков и меню, которое помещается на одной странице."
          items={infoItems}
        />
        <MenuBlock title="Меню" items={menuItems} buttonText="В заказ" onOrder={openModal} />
        <Reviews />
        <ContactForm />
      </main>

      <Footer
        name="Тундук"
        description="Кофейня и обжарка"
        address="Бишкек, ул. Токтогула, 100"
        phone={phone}
      />

      {isOpen && <Modal product={product} phone={phone} onClose={closeModal} />}
    </>
  );
}

export default App;
