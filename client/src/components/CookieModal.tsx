import React, { useState, useEffect } from 'react';
import './CookieModal.css';

const CookieModal: React.FC = () => {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    // Проверяем, принял ли пользователь cookie ранее
    const cookiesAccepted = localStorage.getItem('cookiesAccepted');
    if (!cookiesAccepted) {
      // Показываем модальное окно с небольшой задержкой для плавности
      setTimeout(() => setIsVisible(true), 500);
    }
  }, []);

  const handleAccept = () => {
    localStorage.setItem('cookiesAccepted', 'true');
    setIsVisible(false);
  };

  if (!isVisible) return null;

  return (
    <div className="cookie-modal-overlay" onClick={handleAccept}>
      <div className="cookie-modal" onClick={(e) => e.stopPropagation()}>
        <div className="cookie-modal-icon">
          🍪
        </div>
        <h3 className="cookie-modal-title">Мы используем cookie</h3>
        <p className="cookie-modal-text">
          Этот сайт использует файлы cookie для улучшения работы и повышения
          эффективности сайта. Продолжая использовать наш сайт, вы соглашаетесь
          с использованием файлов cookie.
        </p>
        <button className="cookie-modal-button" onClick={handleAccept}>
          Принять
        </button>
      </div>
    </div>
  );
};

export default CookieModal;
