import "./Hero.css";

export function Hero() {
  return (
    <section className="hero">
      <div className="hero__overlay"></div>
      <div className="container hero__content">
        <h1 className="hero__title">
          Индивидуальные уроки гитары в&nbsp;Ульяновске
        </h1>
        <p className="hero__subtitle">Ваш путь к музыке в комфортном ритме</p>
        <p className="hero__description">
          Студия индивидуальных занятий для тех, кто ценит личный подход, уютную
          атмосферу и настоящий профессионализм
        </p>
        <a
          href="https://yandex.ru/business/widget/request/company/224925750568"
          className="hero__button"
        >
          Записаться на пробный урок
        </a>
        <div className="hero__features">
          <div className="hero__feature">
            <span className="hero__feature-icon">🎯</span>
            <span>Индивидуальный подход</span>
          </div>
          <div className="hero__feature">
            <span className="hero__feature-icon">🎸</span>
            <span>Инструменты предоставляются</span>
          </div>
          <div className="hero__feature">
            <span className="hero__feature-icon">📍</span>
            <span>Удобное расположение</span>
          </div>
        </div>
      </div>
    </section>
  );
}
