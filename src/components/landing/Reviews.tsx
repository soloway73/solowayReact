import { useState } from 'react';
import './Reviews.css';

export function Reviews() {
  const [currentIndex, setCurrentIndex] = useState(0);

  const reviews = [
    {
      name: 'Александр, 34 года',
      role: 'Учится 6 месяцев',
      text: 'Всегда мечтал научиться играть на гитаре, но в музыкальной школе отбили всё желание. В «Гитарном кабинете» совершенно другой подход — спокойно, понятно, с удовольствием. Уже играю свои любимые песни!',
      rating: 5,
    },
    {
      name: 'Елена, мама Артёма (12 лет)',
      role: 'Учится 1 год',
      text: 'Сын ходит с огромным удовольствием. Ильяс Равильевич умеет найти подход к ребёнку, занятия проходят в игровой форме. Артём уже играет первые аккорды и очень гордится собой.',
      rating: 5,
    },
    {
      name: 'Дмитрий, 28 лет',
      role: 'Учится 3 месяца',
      text: 'Пришёл полным нулём, сейчас уже играю «Ноктюрн» Мишеля. Очень нравится атмосфера в кабинете — уютно, тихо, ничего не отвлекает. Рекомендую всем, кто хочет научиться для себя.',
      rating: 5,
    },
    {
      name: 'Ольга, 42 года',
      role: 'Учится 8 месяцев',
      text: 'Никогда не думала, что в моём возрасте можно начать учиться играть. Ильяс Равильевич очень терпеливый преподаватель, объясняет всё понятно. Это моя отдушина после работы.',
      rating: 5,
    },
  ];

  const prevReview = () => {
    setCurrentIndex((prev) => (prev === 0 ? reviews.length - 1 : prev - 1));
  };

  const nextReview = () => {
    setCurrentIndex((prev) => (prev === reviews.length - 1 ? 0 : prev + 1));
  };

  return (
    <section id="reviews" className="reviews">
      <div className="container reviews__container">
        <h2 className="section-title reviews__title">Отзывы учеников</h2>
        
        <div className="reviews__slider">
          <button className="reviews__arrow reviews__arrow--prev" onClick={prevReview}>
            ←
          </button>
          
          <div className="reviews__track">
            {reviews.map((review, index) => (
              <div
                key={index}
                className={`reviews__card ${index === currentIndex ? 'reviews__card--active' : ''}`}
              >
                <div className="reviews__rating">
                  {'★'.repeat(review.rating)}
                </div>
                <p className="reviews__text">«{review.text}»</p>
                <div className="reviews__author">
                  <strong>{review.name}</strong>
                  <span>{review.role}</span>
                </div>
              </div>
            ))}
          </div>
          
          <button className="reviews__arrow reviews__arrow--next" onClick={nextReview}>
            →
          </button>
        </div>
        
        <div className="reviews__dots">
          {reviews.map((_, index) => (
            <button
              key={index}
              className={`reviews__dot ${index === currentIndex ? 'reviews__dot--active' : ''}`}
              onClick={() => setCurrentIndex(index)}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
