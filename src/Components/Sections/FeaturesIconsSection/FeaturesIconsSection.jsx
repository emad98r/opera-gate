import React from "react";
import "./FeaturesIconsSection.scss";

export default function FeaturesIconsSection() {
  const features = [
    {
      id: 1,
      icon: "💧",
      title: "مقاوم للسوائل",
      description: "حماية ضد البلل والبقع اليومية",
      color: "#3498db",
      animation: "float",
    },
    {
      id: 2,
      icon: "🚫",
      title: "لا يحتاج للكوي",
      description: "يبقى مكويًا طوال الوقت",
      color: "#e74c3c",
      animation: "pulse",
    },
    {
      id: 3,
      icon: "⭐",
      title: "عالي الجودة",
      description: "خامات فاخرة وتنفيذ ممتاز",
      color: "#f1c40f",
      animation: "spin",
    },
    {
      id: 4,
      icon: "❤️",
      title: "مريح للبشرة",
      description: "ناعم على البشرة، لا يسبب حساسية",
      color: "#e84393",
      animation: "bounce",
    },
    {
      id: 5,
      icon: "🧼",
      title: "سهل التنظيف",
      description: "غسيل سريع وجفاف أسرع",
      color: "#00cec9",
      animation: "float",
    },
    {
      id: 6,
      icon: "🌬️",
      title: "تنفس جيد",
      description: "لا يحبس الحرارة، مريح في كل الفصول",
      color: "#0984e3",
      animation: "wave",
    },
    {
      id: 7,
      icon: "🛡️",
      title: "متين وقوي",
      description: "لا يتلف بسهولة، يدوم لفترات طويلة",
      color: "#636e72",
      animation: "pulse",
    },
    {
      id: 8,
      icon: "✨",
      title: "لمعان دائم",
      description: "يحافظ على بريقه مع كل غسلة",
      color: "#a29bfe",
      animation: "shine",
    },
  ];

  return (
    <section className="features-icons-section" dir="rtl">
      <div className="section-header">
        <h2 className="section-title">مميزات المنتج</h2>
        <p className="section-subtitle">جودة واستدامة في كل تفصيلة</p>
        <div className="header-ornament">
          <div className="ornament-line"></div>
          <div className="ornament-circle"></div>
          <div className="ornament-line"></div>
        </div>
      </div>

      <div className="features-grid">
        {features.map((feature) => (
          <div
            className="feature-card"
            key={feature.id}
            style={{
              "--feature-color": feature.color,
              "--animation-type": feature.animation,
            }}
          >
            <div className="icon-container">
              <div className="icon-wrapper">
                <span className="feature-icon">{feature.icon}</span>

                {/* Animated background effect */}
                <div className="icon-bg-effect"></div>

                {/* Floating particles */}
                <div className="particle p1"></div>
                <div className="particle p2"></div>
                <div className="particle p3"></div>
              </div>
            </div>

            <div className="feature-content">
              <h3 className="feature-title">{feature.title}</h3>
              <p className="feature-description">{feature.description}</p>
            </div>

            {/* Decorative corner elements */}
            <div className="corner corner-tl"></div>
            <div className="corner corner-tr"></div>
            <div className="corner corner-bl"></div>
            <div className="corner corner-br"></div>
          </div>
        ))}
      </div>

      <div className="section-decoration">
        <div className="decoration-wave"></div>
      </div>
    </section>
  );
}
