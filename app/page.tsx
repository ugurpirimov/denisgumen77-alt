"use client";

import { useEffect, useState } from "react";

type Locale = "ru" | "en" | "tr";

const copy = {
  ru: {
    nav: ["Магазин", "Студии", "Мастера", "Сообщество", "Блог"],
    search: "Поиск товаров, студий и мастеров...",
    login: "Войти",
    label: "GIA PROFESSIONAL",
    hero: "Профессиональные товары для тату-индустрии",
    lead: "Краски, машинки, картриджи, расходники и уход. Проверенные бренды для мастеров, студий и клиентов.",
    shop: "Перейти в магазин",
    studio: "Найти студию",
    benefits: [["✓", "Оригинальные товары", "Только проверенные бренды"], ["▣", "Быстрая доставка", "2-4 рабочих дня"], ["⌁", "Безопасная оплата", "Защита платежей"], ["◎", "Поддержка 24/7", "Поможем с выбором"]],
    categories: "Популярные категории",
    categoryLead: "Всё необходимое для студии и клиента",
    all: "Смотреть все →",
    productTitle: "Хиты продаж",
    productLead: "Выбор профессиональных мастеров",
    profile: "Профиль",
    profileTheme: "Внешний вид профиля",
    light: "Белый фон",
    dark: "Тёмный фон",
    lang: "Язык",
    basket: "Корзина",
    added: "Товар добавлен в корзину",
  },
  en: {
    nav: ["Shop", "Studios", "Artists", "Community", "Blog"],
    search: "Search products, studios and artists...",
    login: "Sign in",
    label: "GIA PROFESSIONAL",
    hero: "Professional supplies for the tattoo industry",
    lead: "Inks, machines, cartridges, consumables and care. Verified brands for artists, studios and clients.",
    shop: "Visit shop",
    studio: "Find a studio",
    benefits: [["✓", "Original products", "Verified brands only"], ["▣", "Fast delivery", "2-4 business days"], ["⌁", "Secure payment", "Payment protection"], ["◎", "Support 24/7", "We will help you choose"]],
    categories: "Popular categories",
    categoryLead: "Everything for studios and clients",
    all: "View all →",
    productTitle: "Best sellers",
    productLead: "Chosen by professional artists",
    profile: "Profile",
    profileTheme: "Profile appearance",
    light: "White background",
    dark: "Dark background",
    lang: "Language",
    basket: "Cart",
    added: "Item added to cart",
  },
  tr: {
    nav: ["Mağaza", "Stüdyolar", "Sanatçılar", "Topluluk", "Blog"],
    search: "Ürün, stüdyo ve sanatçı ara...",
    login: "Giriş yap",
    label: "GIA PROFESSIONAL",
    hero: "Dövme endüstrisi için profesyonel ürünler",
    lead: "Boyalar, makineler, kartuşlar, sarf malzemeleri ve bakım. Sanatçılar, stüdyolar ve müşteriler için doğrulanmış markalar.",
    shop: "Mağazaya git",
    studio: "Stüdyo bul",
    benefits: [["✓", "Orijinal ürünler", "Yalnızca doğrulanmış markalar"], ["▣", "Hızlı teslimat", "2-4 iş günü"], ["⌁", "Güvenli ödeme", "Ödeme koruması"], ["◎", "7/24 destek", "Seçim yapmanıza yardım ederiz"]],
    categories: "Popüler kategoriler",
    categoryLead: "Stüdyo ve müşteri için gerekli her şey",
    all: "Tümünü gör →",
    productTitle: "Çok satanlar",
    productLead: "Profesyonel sanatçıların tercihi",
    profile: "Profil",
    profileTheme: "Profil görünümü",
    light: "Beyaz arka plan",
    dark: "Koyu arka plan",
    lang: "Dil",
    basket: "Sepet",
    added: "Ürün sepete eklendi",
  },
} as const;

const categories = [
  ["◆", "Краски", "42 бренда"],
  ["✦", "Машинки", "Беспроводные"],
  ["⌁", "Картриджи", "Все конфигурации"],
  ["ϟ", "Блоки питания", "Надёжная энергия"],
  ["◉", "Аксессуары", "Для рабочего места"],
  ["+", "Заживление", "Для клиентов"],
];

const products = [
  ["DYNAMIC", "Dynamic Black Ink", "Профессиональная серия GIA", "2 490 ₽", "ink"],
  ["GIA", "GIA Flux Pen", "Беспроводная машинка", "18 900 ₽", "pen"],
  ["20", "RL Cartridges 20 шт.", "Точность каждой линии", "3 990 ₽", "cartridge"],
];

export default function Home() {
  const [locale, setLocale] = useState<Locale>("ru");
  const [profileOpen, setProfileOpen] = useState(false);
  const [lightTheme, setLightTheme] = useState(false);
  const [cartCount, setCartCount] = useState(0);
  const [notice, setNotice] = useState("");
  const t = copy[locale];

  useEffect(() => {
    const stored = window.localStorage.getItem("gia-locale") as Locale | null;
    const system = navigator.language.toLowerCase().slice(0, 2) as Locale;
    if (stored && stored in copy) setLocale(stored);
    else if (system in copy) setLocale(system);
  }, []);

  function changeLocale(next: Locale) {
    setLocale(next);
    window.localStorage.setItem("gia-locale", next);
  }

  function addToCart() {
    setCartCount((count) => count + 1);
    setNotice(t.added);
    window.setTimeout(() => setNotice(""), 2600);
  }

  return (
    <main className={lightTheme ? "site site--light" : "site"}>
      <div className="ambient ambient--one" />
      <div className="ambient ambient--two" />
      <header className="header container">
        <a className="brand" href="#top" aria-label="GIA">
          G<span>I</span>A
        </a>
        <nav aria-label="Основная навигация">
          {t.nav.map((item, index) => <a className={index === 0 ? "active" : ""} href={index === 0 ? "#shop" : "#coming"} key={item}>{item}</a>)}
        </nav>
        <div className="header-actions">
          <label className="search"><span>⌕</span><input aria-label={t.search} placeholder={t.search} /></label>
          <button className="icon-button" aria-label="Избранное">♡</button>
          <button className="cart-button" aria-label={t.basket}>▱<b>{cartCount || 3}</b></button>
          <button className="avatar" onClick={() => setProfileOpen((open) => !open)} aria-expanded={profileOpen} aria-label={t.profile}>◉</button>
          {profileOpen && <section className="profile-menu" aria-label={t.profile}>
            <strong>{t.profile}</strong>
            <span>{t.profileTheme}</span>
            <button className="theme-toggle" onClick={() => setLightTheme((theme) => !theme)}>
              <i className={lightTheme ? "switch switch--on" : "switch"} /> {lightTheme ? t.dark : t.light}
            </button>
            <div className="language-row"><span>{t.lang}</span>{(["ru", "en", "tr"] as Locale[]).map((item) => <button className={locale === item ? "selected" : ""} onClick={() => changeLocale(item)} key={item}>{item.toUpperCase()}</button>)}</div>
          </section>}
        </div>
      </header>

      <section className="hero container" id="top">
        <div className="hero-copy">
          <span className="eyebrow">✦ {t.label}</span>
          <h1>{t.hero}</h1>
          <p>{t.lead}</p>
          <div className="hero-buttons"><a className="button button--primary" href="#shop">{t.shop}</a><a className="button button--secondary" href="#coming">{t.studio}</a></div>
        </div>
        <div className="hero-art" aria-hidden="true"><div className="glow-disc" /><div className="machine"><i /><b /></div><div className="needle" /></div>
      </section>

      <section className="benefits container" aria-label="Преимущества">
        {t.benefits.map(([icon, title, detail]) => <article key={title}><i>{icon}</i><div><strong>{title}</strong><span>{detail}</span></div></article>)}
      </section>

      <section className="catalog-section container" id="shop">
        <div className="section-heading"><div><h2>{t.categories}</h2><p>{t.categoryLead}</p></div><a href="#coming">{t.all}</a></div>
        <div className="categories">{categories.map(([icon, title, detail]) => <button className="category" key={title}><i>{icon}</i><strong>{title}</strong><span>{detail}</span><b /></button>)}</div>
      </section>

      <section className="catalog-section container products" id="coming">
        <div className="section-heading"><div><h2>{t.productTitle}</h2><p>{t.productLead}</p></div><a href="#shop">{t.all}</a></div>
        <div className="product-grid">{products.map(([mark, title, detail, price, kind]) => <article className="product" key={title}>
          <div className={`product-art product-art--${kind}`}><span>{mark}</span><i /></div>
          <div className="product-details"><button aria-label="Добавить в избранное">♡</button><h3>{title}</h3><p>{detail}</p><span className="rating">★★★★★ <em>4.9</em></span><div><strong>{price}</strong><button onClick={addToCart} aria-label="Добавить в корзину">▱</button></div></div>
        </article>)}</div>
      </section>

      <footer className="footer container"><a className="brand" href="#top">G<span>I</span>A</a><p>Профессиональная платформа для тату-индустрии</p><small>© 2026 GIA</small></footer>
      {notice && <div className="notice" role="status">✓ {notice}</div>}
    </main>
  );
}
