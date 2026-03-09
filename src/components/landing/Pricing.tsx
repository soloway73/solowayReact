import "./Pricing.css";

export function Pricing() {
  const tariffs = [
    {
      name: "Пробный урок",
      price: "500 ₽",
      description: "Знакомство с преподавателем, определение уровня и целей",
      highlight: "Бесплатно при покупке абонемента",
      features: [
        "30-45 минут занятия",
        "Оценка текущего уровня",
        "Постановка целей обучения",
        "Знакомство с кабинетом",
      ],
    },
    {
      name: "Абонемент на месяц (4 занятия)",
      price: "6 500 ₽",
      description: "Оптимальный вариант для стабильных занятий",
      features: [
        "4 индивидуальных занятия",
        "Длительность 60 минут",
        "Инструмент предоставляется",
        "Методические материалы",
      ],
    },
    {
      name: "Абонемент на месяц (8 занятий)",
      price: "10 000 ₽",
      description: "Для тех, кто хочет прогрессировать быстрее",
      highlight: "Выгода 3 000 ₽",
      features: [
        "8 индивидуальных занятий",
        "Длительность 60 минут",
        "Инструмент предоставляется",
        "Приоритетная запись",
      ],
    },
    {
      name: "Абонемент на 2 месяца (16 занятий)",
      price: "17 000 ₽",
      description: "Максимальная выгода для серьёзного подхода",
      highlight: "Выгода 6 000 ₽",
      features: [
        "16 индивидуальных занятий",
        "Длительность 60 минут",
        "Инструмент предоставляется",
        "Персональный план обучения",
      ],
    },
  ];

  return (
    <section id="pricing" className="pricing">
      <div className="container pricing__container">
        <h2 className="section-title pricing__title">Тарифы</h2>
        <div className="pricing__grid">
          {tariffs.map((tariff, index) => (
            <div
              key={index}
              className={`pricing__card ${
                tariff.highlight ? "pricing__card--featured" : ""
              }`}
            >
              {tariff.highlight && (
                <span className="pricing__badge">{tariff.highlight}</span>
              )}
              <h3 className="pricing__card-name">{tariff.name}</h3>
              <div className="pricing__card-price">{tariff.price}</div>
              <p className="pricing__card-description">{tariff.description}</p>
              <ul className="pricing__card-features">
                {tariff.features.map((feature, featureIndex) => (
                  <li key={featureIndex} className="pricing__card-feature">
                    <span className="pricing__check">✓</span>
                    {feature}
                  </li>
                ))}
              </ul>
              <a
                href="https://yandex.ru/business/widget/request/company/224925750568"
                className="pricing__card-button"
              >
                Записаться
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
