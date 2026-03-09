import './Teacher.css';

export function Teacher() {
  return (
    <section id="teacher" className="teacher">
      <div className="container teacher__container">
        <h2 className="section-title teacher__title">Преподаватель</h2>
        <div className="teacher__content">
          <div className="teacher__photo">
            <div className="teacher__photo-placeholder">
              <span>📷</span>
              <p>Фото преподавателя</p>
            </div>
          </div>
          <div className="teacher__info">
            <h3 className="teacher__name">Ильяс Равильевич</h3>
            <p className="teacher__quote">
              «Музыка — это язык, на котором может говорить каждый. 
              Моя задача — помочь вам найти свой голос и научиться выражать себя через гитару.»
            </p>
            <ul className="teacher__credentials">
              <li>
                <span className="teacher__credentials-icon">🎓</span>
                <div>
                  <strong>Профильное образование</strong>
                  <p>Консерватория по классу гитары</p>
                </div>
              </li>
              <li>
                <span className="teacher__credentials-icon">📅</span>
                <div>
                  <strong>Более 10 лет опыта</strong>
                  <p>Преподавательской деятельности</p>
                </div>
              </li>
              <li>
                <span className="teacher__credentials-icon">👥</span>
                <div>
                  <strong>Более 1000 учеников</strong>
                  <p>Научились играть с нуля</p>
                </div>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
