// ===== МАСИВ ТОВАРІВ =====
const products = [
  {
    id: 1, name: "iPhone 14 Pro", model: "ip14",
    price: 38999, oldPrice: 44999, badge: "sale",
    img: "img/iphone_14_pro_balck.jpg",
    desc: "A16 Bionic, Dynamic Island, 48МП камера.",
    full: "Чіп A16 Bionic — надшвидка продуктивність. Dynamic Island — новий спосіб взаємодії. Основна камера 48МП, апертура f/1.78. Дисплей завжди увімкнений."
  },
  {
    id: 2, name: "iPhone 15 Pro", model: "ip15",
    price: 49999, oldPrice: null, badge: "new",
    img: "img/iphone_15_pro_silverjpg.webp",
    desc: "Титан, USB-C, кнопка дій, 5× зум.",
    full: "Перший iPhone з USB-C. Титановий корпус — легший і міцніший. Кнопка дій — налаштовуй під себе. Оптичний зум 5×."
  },
  {
    id: 3, name: "iPhone 16 Pro", model: "ip16",
    price: 59999, oldPrice: null, badge: "hit",
    img: "img/iphone_16_pro_selver.jpg",
    desc: "A18 Pro, Camera Control, 4K 120fps.",
    full: "Camera Control — фізичне управління камерою. Чіп A18 Pro для AI-задач. Запис 4K при 120fps — як у кіно."
  },
  {
    id: 4, name: "iPhone 17 Pro", model: "ip17",
    price: 74999, oldPrice: null, badge: "new",
    img: "img/iphone_17_pro_blue-blek.png",
    desc: "A19 Pro, ProMotion OLED 120Гц.",
    full: "Найшвидший мобільний чіп A19 Pro. ProMotion OLED 120Гц адаптується під контент. Революційна камерна система."
  },

];

// ===== МАСИВ НОВИН =====
const news = [
  {
    id: 1, title: "iStore — офіційний партнер Apple", date: "15 Березня 2025",
    status: "critical", label: "Дуже важлива", img: "img/news_1.png",
    text: "iStore отримав офіційний статус авторизованого партнера Apple в Україні. Кожен пристрій — оригінальний, з офіційною гарантією та повною підтримкою."
  },
  {
    id: 2, title: "iPhone 17 Pro вже у продажу!", date: "10 Березня 2025",
    status: "important", label: "Важлива", img: "img/news_2.png",
    text: "Найпотужніший iPhone в історії вже є у нашому магазині. Замовляйте зараз — безкоштовна доставка по всій Україні від 10 000 ₴."
  },
  {
    id: 3, title: "Весняний розпродаж — до -20%", date: "1 Березня 2025",
    status: "important", label: "Важлива", img: "img/news_3.png",
    text: "Знижки до 20% на iPhone 14 Pro та iPhone 15 Pro. Акція діє до 31 березня або до вичерпання запасів."
  },
  {
    id: 4, title: "Гарантія збільшена до 2 років", date: "20 Лютого 2025",
    status: "normal", label: "Звичайна", img: "img/news_4.png",
    text: "Розширили гарантію на всі пристрої до 2 років. Стосується виробничих дефектів для всіх покупок у нашому магазині."
  },
  {
    id: 5, title: "Нова програма trade-in", date: "5 Лютого 2025",
    status: "normal", label: "Звичайна", img: "img/news_1.png",
    text: "Здайте старий iPhone — отримайте знижку на новий. Чесна оцінка кожного пристрою незалежно від стану."
  }
];
