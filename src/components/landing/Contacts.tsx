import './Contacts.css';

export function Contacts() {
  return (
    <section id="contacts" className="contacts">
      <div className="container contacts__container">
        <h2 className="section-title contacts__title">Контакты</h2>
        
        <div className="contacts__content">
          <div className="contacts__info">
            <div className="contacts__item">
              <span className="contacts__icon">📍</span>
              <div>
                <h3>Адрес</h3>
                <p>г. Ульяновск, ул. Лесная, 10а</p>
              </div>
            </div>
            
            <div className="contacts__item">
              <span className="contacts__icon">📞</span>
              <div>
                <h3>Телефон</h3>
                <a href="tel:+79991234567">+7 (999) 123-45-67</a>
              </div>
            </div>
            
            <div className="contacts__item">
              <span className="contacts__icon">💬</span>
              <div>
                <h3>Мессенджеры</h3>
                <div className="contacts__messengers">
                  <a href="#" className="contacts__messenger">Telegram</a>
                  <a href="#" className="contacts__messenger">WhatsApp</a>
                  <a href="#" className="contacts__messenger">VK</a>
                </div>
              </div>
            </div>
            
            <div className="contacts__item">
              <span className="contacts__icon">🕐</span>
              <div>
                <h3>Режим работы</h3>
                <p>Пн-Пт: 10:00 — 21:00</p>
                <p>Сб: 10:00 — 18:00</p>
              </div>
            </div>
          </div>
          
          <div className="contacts__map">
            <div className="contacts__map-placeholder">
              <span>🗺️</span>
              <p>Карта: ул. Лесная, 10а</p>
              <a href="https://yandex.ru/maps" target="_blank" rel="noopener noreferrer" className="contacts__map-link">
                Открыть в Яндекс.Картах
              </a>
            </div>
          </div>
        </div>
        
        <div className="contacts__cta">
          <h3>Готовы начать?</h3>
          <p>Запишитесь на пробный урок прямо сейчас</p>
          <a href="tel:+79991234567" className="contacts__button">Позвонить</a>
        </div>
      </div>
    </section>
  );
}
