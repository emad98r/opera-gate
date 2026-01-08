import React, { useState, useEffect } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import "./ImageSlider.scss";
import img1 from "../../../assets/Images/1.png";
import img2 from "../../../assets/Images/2.png";
import img3 from "../../../assets/Images/3.png";

const slides = [
  {
    img: img1,
    title: "عباية فاخرة",
    description: "خامة مميزة وقصة متقنة تناسب كل مناسبة.",
    button: "تسوقى الآن",
  },
  {
    img: img2,
    title: "أناقة يومك",
    description: "اختارى إطلالة تُعبّر عن ذوقك.",
    button: "تصفحي التشكيلة",
  },
  {
    img: img3,
    title: "جمال التفاصيل",
    description: "كل خطوة مع عباية راقية تكمل أناقتك.",
    button: "اكتشفي المزيد",
  },
];

export default function ImageSlider() {
  const [current, setCurrent] = useState(0);
  const length = slides.length;

  // Auto slide every 5s
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrent((prev) => (prev + 1) % length);
    }, 5000);
    return () => clearInterval(timer);
  }, [length]);

  const prevSlide = () => {
    setCurrent(current === 0 ? length - 1 : current - 1);
  };

  const nextSlide = () => {
    setCurrent((current + 1) % length);
  };

  const goToSlide = (index) => {
    setCurrent(index);
  };

  return (
    <div className="image-slider">
      <button className="arrow left" onClick={prevSlide}>
        <ChevronLeft size={32} />
      </button>
      <button className="arrow right" onClick={nextSlide}>
        <ChevronRight size={32} />
      </button>

      {slides.map((slide, index) => (
        <div
          className={`slide ${index === current ? "active" : ""}`}
          key={index}
          style={{ backgroundImage: `url(${slide.img})` }}
        >
          {index === current && (
            <div className="info">
              <h2>{slide.title}</h2>
              <p>{slide.description}</p>
              <button className="slide-button">{slide.button}</button>
            </div>
          )}
        </div>
      ))}

      {/* Indicators/Dots */}
      <div className="indicators">
        {slides.map((_, index) => (
          <div
            key={index}
            className={`dot ${index === current ? "active" : ""}`}
            onClick={() => goToSlide(index)}
          />
        ))}
      </div>
    </div>
  );
}
