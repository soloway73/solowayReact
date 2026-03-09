import './Footer.css';

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="footer">
      <div className="container footer__container">
        <div className="footer__content">
          <div className="footer__brand">
            <span className="footer__logo-icon">🎸</span>
            <span className="footer__logo-text">Гитарный кабинет</span>
          </div>
          
          <div className="footer__links">
            <a href="#about">О нас</a>
            <a href="#programs">Программы</a>
            <a href="#pricing">Тарифы</a>
            <a href="#contacts">Контакты</a>
          </div>
        </div>
        
        <div className="footer__bottom">
          <p>© {currentYear} Гитарный кабинет. Все права защищены.</p>
          <p>г. Ульяновск, ул. Лесная, 10а</p>
        </div>
      </div>
    </footer>
  );
}
