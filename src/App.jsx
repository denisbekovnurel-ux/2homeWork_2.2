import Header from './components/Header/Header';
import HeroBlock from './components/HeroBlock/HeroBlock';
import InfoBlock from './components/InfoBlock/InfoBlock';
import Footer from './components/Footer/Footer';

const links = [
  { label: 'О нас', href: '#about' },
  { label: 'Меню', href: '#menu' },
  { label: 'Контакты', href: '#contacts' },
];

const benefits = [
  { title: 'Свежая обжарка', text: 'Каждый пакет подписан датой обжарки. Старше 14 дней не продаём.' },
  { title: 'Прямые поставки', text: 'Работаем с небольшими фермами в Эфиопии и Колумбии.' },
  { title: 'Бариста объяснит', text: 'Расскажем про вкус и подберём зерно под ваш способ заваривания.' },
];

const drinks = [
  { title: 'Эспрессо', text: 'Насыщенный кофе — 120 сом' },
  { title: 'Капучино', text: 'Эспрессо с молочной пеной — 180 сом' },
  { title: 'Фильтр', text: 'Кофе альтернативного заваривания — 160 сом' },
];

function App() {
  return (
    <>
      <Header logo="Тундук" links={links} buttonLabel="Позвонить" buttonHref="tel:+996555000000" />
      <main>
        <HeroBlock
          title="Кофе, который обжарили вчера"
          subtitle="Небольшая обжарка в центре Бишкека. Берём зерно у фермеров напрямую и жарим партиями по 5 кг."
          primaryAction={{ label: 'Смотреть меню', href: '#menu' }}
          secondaryAction={{ label: 'Как нас найти', href: '#contacts' }}
        />
        <InfoBlock id="about" title="Почему к нам возвращаются" text="Одна обжарочная машина, шесть столиков и меню, которое помещается на одной странице." items={benefits} />
        <InfoBlock id="menu" title="Меню" text="Выберите любимый напиток." items={drinks} />
      </main>
      <Footer name="Тундук" description="Кофейня и обжарка" address="Бишкек, ул. Токтогула, 100" phone="+996 555 00 00 00" year={2026} />
    </>
  );
}

export default App;
