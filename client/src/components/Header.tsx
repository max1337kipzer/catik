import React from "react";
import { Link } from "react-router-dom";
import "../style.css";

export default function Header() {
  return (
    <header className="header">
      <nav className="nav">
        <Link to="/" className="logo">Корочки.есть</Link>
        <div className="nav-links">
          <Link to="/apply">Подача заявки</Link>
          <Link to="/dashboard">Личный кабинет</Link>
          <Link to="/admin">Админ-панель</Link>
          <Link to="/login">Вход</Link>
          <Link to="/register">Регистрация</Link>
        </div>
      </nav>
    </header>
  );
}

