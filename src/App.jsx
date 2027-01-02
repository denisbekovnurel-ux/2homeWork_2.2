import { useCallback, useEffect, useLayoutEffect, useState } from 'react';
import { Route, Routes, useLocation, useNavigate } from 'react-router-dom';
import Modal from './components/Modal/Modal';
import Header from './components/Header/Header';
import HeroBlock from './components/HeroBlock/HeroBlock';
import InfoBlock from './components/InfoBlock/InfoBlock';
import Footer from './components/Footer/Footer';
import Reviews from './components/Reviews/Reviews';
import MenuPage from './pages/MenuPage';
import ProductPage from './pages/ProductPage';
import ContactsPage from './pages/ContactsPage';

const navLinks = [
  { label: 'Главная', href: '/' },
  { label: 'Меню', href: '/menu' },
  { label: 'Контакты', href: '/contacts' },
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

function App() {
  const [isOpen, setIsOpen] = useState(false);
  const [cart, setCart] = useState(() => {
    try {
      const saved = JSON.parse(localStorage.getItem('tunduk-cart') || '[]');
      return Array.isArray(saved) ? saved.filter((item) => item.id && item.quantity > 0) : [];
    } catch {
      return [];
    }
  });
  const navigate = useNavigate();
  const { pathname } = useLocation();

  useLayoutEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' });
  }, [pathname]);
  const phone = '+996 555 00 00 00';

  useEffect(() => {
    try {
      localStorage.setItem('tunduk-cart', JSON.stringify(cart));
    } catch {
      return;
    }
  }, [cart]);

  const openModal = (item = null) => {
    if (!item && cart.length === 0 && pathname !== '/menu') {
      navigate('/menu');
      return;
    }
    if (item) {
      setCart((previous) => {
        const existing = previous.find((entry) => entry.id === item.id);
        return existing
          ? previous.map((entry) => entry.id === item.id ? { ...entry, quantity: entry.quantity + 1 } : entry)
          : [...previous, { ...item, quantity: 1 }];
      });
    }
    setIsOpen(true);
  };

  const closeModal = useCallback(() => setIsOpen(false), []);
  const clearCart = useCallback(() => setCart([]), []);

  const changeQuantity = (id, amount) => {
    setCart((previous) => previous
      .map((item) => item.id === id ? { ...item, quantity: item.quantity + amount } : item)
      .filter((item) => item.quantity > 0));
  };

  const count = cart.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <>
      <Header logo="Тундук" links={navLinks} buttonText={count ? `Заказ · ${count}` : 'Заказать'} onOrder={() => openModal()} />
      <main>
        <Routes>
          <Route path="/" element={
            <>
              <HeroBlock
                title="Кофе, который обжарили вчера"
                subtitle="Небольшая обжарка в центре Бишкека. Зерно берём у фермеров напрямую, жарим партиями по 5 кг, и заваривает у нас тот, кто эту партию жарил."
                primaryText="Заказать"
                secondaryText="Смотреть меню"
                onOrder={() => openModal()}
                onMenu={() => navigate('/menu')}
              />
              <InfoBlock
                title="Почему к нам возвращаются"
                text="Мы не гонимся за размером. Одна обжарочная машина, шесть столиков и меню, которое помещается на одной странице."
                items={infoItems}
              />
              <Reviews />
            </>
          } />
          <Route path="/menu" element={<MenuPage onOrder={openModal} />} />
          <Route path="/menu/:id" element={<ProductPage onOrder={openModal} />} />
          <Route path="/contacts" element={<ContactsPage phone={phone} />} />
          <Route path="*" element={<p>Страница не найдена</p>} />
        </Routes>
      </main>
      <Footer name="Тундук" description="Кофейня и обжарка" address="Бишкек, ул. Токтогула, 100" phone={phone} />
      {isOpen && <Modal cart={cart} onClose={closeModal} onChangeQuantity={changeQuantity} onOrdered={clearCart} />}
    </>
  );
}

export default App;
