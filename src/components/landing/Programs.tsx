import "./Programs.css";

export function Programs() {
  const programs = [
    {
      icon: "👨‍🎓",
      title: "Для взрослых",
      description:
        "Научитесь играть любимые песни в любом возрасте. Снимите стресс и реализуйте творческий потенциал.",
    },
    {
      icon: "👦",
      title: "Для детей",
      description:
        "Качественное дополнительное образование для детей и подростков от 10 до 17 лет.",
    },
    {
      icon: "🎵",
      title: "С нуля",
      description:
        "Никогда не держали гитару? Начнём с основ и постепенно придём к любимым композициям.",
    },
    {
      icon: "🎸",
      title: "Повышение мастерства",
      description:
        "Уже играете? Помогем выйти на новый уровень: техника, теория, импровизация.",
    },
  ];

  return (
    <section id="programs" className="programs">
      <div className="container programs__container">
        <h2 className="section-title programs__title">Программы обучения</h2>
        <div className="programs__grid">
          {programs.map((program, index) => (
            <div key={index} className="programs__card">
              <span className="programs__card-icon">{program.icon}</span>
              <h3 className="programs__card-title">{program.title}</h3>
              <p className="programs__card-description">
                {program.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
