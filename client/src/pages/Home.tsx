import React from "react";
import Slider from "../components/Slider";

export default function Home() {
  return (
    <div className="home-container">
      <h1>Добро пожаловать в "Корочки.есть"</h1>
      <p>Портал онлайн-записи на курсы ДПО</p>
      <Slider />
      {/* Баннер cookie, ссылки на регистрацию/вход/подачу заявки */}
    </div>
  );
}

