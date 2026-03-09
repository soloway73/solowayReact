import './About.css';

export function About() {
  return (
    <section id="about" className="about">
      <div className="container about__container">
        <div className="about__content">
          <h2 className="section-title about__title">О нас</h2>
          <p className="about__text">
            <strong>«Гитарный кабинет»</strong> — это не просто студия уроков гитары. 
            Это творческая лаборатория, место силы, где музыка оживает в руках каждого ученика.
          </p>
          <p className="about__text">
            Мы создали пространство, свободное от «музыкальной зубрёжки» и строгих академических рамок. 
            Здесь вы найдёте уютную атмосферу, индивидуальный подход и поддержку на каждом шаге вашего пути.
          </p>
          
          <div className="about__features">
            <div className="about__feature">
              <span className="about__feature-icon">🎯</span>
              <div>
                <h3>Только индивидуальные занятия</h3>
                <p>Никаких групп — всё внимание преподавателя только вам</p>
              </div>
            </div>
            <div className="about__feature">
              <span className="about__feature-icon">🎸</span>
              <div>
                <h3>Инструменты предоставляются</h3>
                <p>Не нужно покупать гитару для первых занятий</p>
              </div>
            </div>
            <div className="about__feature">
              <span className="about__feature-icon">👟</span>
              <div>
                <h3>Сменная обувь</h3>
                <p>Заботимся о чистоте и уюте в кабинете</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
