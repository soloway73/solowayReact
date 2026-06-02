import React, {
  useState,
  useEffect,
  useRef,
  useCallback,
  type MouseEvent,
} from "react";
import "./PromoPopup.css";

interface PromoPopupProps {
  /** Текст кнопки призыва к действию */
  ctaText?: string;
  /** URL, на который ведёт кнопка */
  ctaHref?: string;
  /** Необязательный коллбэк перед переходом (например, для аналитики) */
  onCtaClick?: () => void;
  /** Показывать попап только один раз за сессию */
  showOncePerSession?: boolean;
  /** Дата окончания акции */
  promoDeadline?: string;
}

const PROMO_STORAGE_KEY = "promoPopupClosed_2026_06";
const DEFAULT_DEADLINE = "2026-06-20T23:59:59";
const DEFAULT_CTA_HREF =
  "https://yandex.ru/business/widget/request/company/224925750568";

const PromoPopup: React.FC<PromoPopupProps> = ({
  ctaText = "Записаться на занятия",
  ctaHref = DEFAULT_CTA_HREF,
  onCtaClick,
  showOncePerSession = true,
  promoDeadline = DEFAULT_DEADLINE,
}) => {
  const popupRef = useRef<HTMLDivElement | null>(null);
  const isPromoActive = new Date() <= new Date(promoDeadline);

  // ✅ Ленивая инициализация: вычисляем состояние синхронно, без useEffect
  const [isOpen, setIsOpen] = useState<boolean>(() => {
    if (!isPromoActive) return false;
    if (showOncePerSession && typeof window !== "undefined") {
      return !sessionStorage.getItem(PROMO_STORAGE_KEY);
    }
    return true;
  });

  // ✅ Мемоизация функции закрытия для безопасного использования в зависимостях
  const handleClose = useCallback((): void => {
    setIsOpen(false);
    if (showOncePerSession && typeof window !== "undefined") {
      sessionStorage.setItem(PROMO_STORAGE_KEY, "true");
    }
  }, [showOncePerSession]);

  const handleOverlayClick = (e: MouseEvent<HTMLDivElement>): void => {
    if (e.target === e.currentTarget) handleClose();
  };

  // ✅ useEffect только для синхронизации с внешними системами (DOM, события)
  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (e: KeyboardEvent): void => {
      if (e.key === "Escape") handleClose();
    };

    document.addEventListener("keydown", handleKeyDown);
    document.body.style.overflow = "hidden";
    popupRef.current?.focus();

    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = "";
    };
  }, [isOpen, handleClose]);

  // ✅ Обработчик клика по CTA: аналитика → закрытие попапа → переход по ссылке
  const handleCta = (): void => {
    try {
      onCtaClick?.();
    } catch (e) {
      console.error("PromoPopup: onCtaClick error", e);
    }
    handleClose();

    if (typeof window !== "undefined") {
      // assign() позволяет пользователю вернуться назад через кнопку "Назад"
      window.location.assign(ctaHref);
    }
  };

  if (!isOpen || !isPromoActive) return null;

  return (
    <div
      className="promo-popup-overlay"
      onClick={handleOverlayClick}
      role="presentation"
    >
      <div
        className="promo-popup-content"
        ref={popupRef}
        tabIndex={-1}
        role="dialog"
        aria-modal="true"
        aria-labelledby="promo-title"
      >
        <button
          className="promo-popup-close"
          onClick={handleClose}
          aria-label="Закрыть"
          type="button"
        >
          &times;
        </button>

        <h2 id="promo-title">🔥 Специальное предложение!</h2>

        <p className="promo-popup-text">
          Абонемент на <strong>3 месяца обучения</strong> (24 занятия) всего за{" "}
          <strong>24 000 ₽</strong>
        </p>

        <p className="promo-popup-deadline">
          ⏳ Акция действует до <strong>20 июня 2026 года</strong>
        </p>

        <button className="promo-popup-cta" onClick={handleCta} type="button">
          {ctaText}
        </button>
      </div>
    </div>
  );
};

export default PromoPopup;
