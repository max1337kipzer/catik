import { useState, useEffect } from "react";
import "../style.css";

const images = [
  "/img1.svg",
  "/img2.svg",
  "/img3.svg",
  "/img4.svg"
];

export default function Slider() {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setIndex((prev) => (prev + 1) % images.length);
    }, 3000);
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="slider">
      {images.map((src, i) => (
        <img
          key={src}
          src={src}
          alt={`Слайд ${i + 1}`}
          className="slide"
          style={{ opacity: i === index ? 1 : 0, zIndex: i === index ? 2 : 1 }}
        />
      ))}
      <div className="slider-nav">
        {images.map((_, i) => (
          <button
            key={i}
            className={i === index ? "slider-dot active" : "slider-dot"}
            onClick={() => setIndex(i)}
          />
        ))}
      </div>
    </div>
  );
}

