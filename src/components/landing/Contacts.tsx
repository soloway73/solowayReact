import "./Contacts.css";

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
                <a href="https://yandex.ru/profile/224925750568?lang=ru&source=wizbiz_new_map_single&mode=routes&ruri=~ymapsbm1%3A%2F%2Forg%3Foid%3D224925750568&type=auto&profile-mode=1&no-distribution=1&rtext=54.325199%2C48.380382~54.330061%2C48.389127">
                  г. Ульяновск, ул. Лесная, 10а
                </a>
              </div>
            </div>

            <div className="contacts__item">
              <span className="contacts__icon">📞</span>
              <div>
                <h3>Телефон</h3>
                <a href="tel:+79991234567">+7 (8422) 33-56-73</a>
              </div>
            </div>

            <div className="contacts__item">
              <span className="contacts__icon">💬</span>
              <div>
                <h3>Мессенджеры</h3>
                <div className="contacts__messengers">
                  <a
                    href="https://t.me/ilyas_soloway"
                    className="contacts__messenger"
                  >
                    TG
                  </a>
                  <a
                    href="https://vk.com/solowaystudio"
                    className="contacts__messenger"
                  >
                    VK
                  </a>
                </div>
              </div>
            </div>

            <div className="contacts__item">
              <span className="contacts__icon">🕐</span>
              <div>
                <h3>Режим работы</h3>
                <p>Исключительно по предварительной записи</p>
              </div>
            </div>
          </div>
        </div>

        <div className="contacts__cta">
          <h3>Готовы начать?</h3>
          <p>Запишитесь на пробный урок прямо сейчас</p>
          <a href="tel:+78422335673" className="contacts__button">
            Позвонить
          </a>
        </div>
      </div>
    </section>
  );
}
