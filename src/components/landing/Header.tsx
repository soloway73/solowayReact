import { useState } from 'react';
import './Header.css';

interface HeaderProps {
  onNavigateMetronome?: () => void;
}

export function Header({ onNavigateMetronome }: HeaderProps) {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const navLinks = [
    { href: '#about', label: 'О нас' },
    { href: '#programs', label: 'Программы' },
    { href: '#teacher', label: 'Преподаватель' },
    { href: '#pricing', label: 'Тарифы' },
    { href: '#reviews', label: 'Отзывы' },
    { href: '#contacts', label: 'Контакты' },
  ];

  return (
    <header className="header">
      <div className="container header__container">
        <a href="#" className="header__logo">
          <span className="header__logo-icon">🎸</span>
          <span className="header__logo-text">Гитарный кабинет</span>
        </a>

        <nav className={`header__nav ${isMenuOpen ? 'header__nav--open' : ''}`}>
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="header__link"
              onClick={() => setIsMenuOpen(false)}
            >
              {link.label}
            </a>
          ))}
          <button
            className="header__metronome-btn"
            onClick={() => {
              setIsMenuOpen(false);
              onNavigateMetronome?.();
            }}
          >
            🎵 Метроном
          </button>
        </nav>

        <button
          className="header__burger"
          onClick={() => setIsMenuOpen(!isMenuOpen)}
          aria-label="Меню"
        >
          <span></span>
          <span></span>
          <span></span>
        </button>
      </div>
    </header>
  );
}
