import React, { useState, useEffect } from "react";
import "./Footer.scss";

// Import React Icons
import {
  FaTwitter,
  FaInstagram,
  FaSnapchatGhost,
  FaTiktok,
  FaHome,
  FaTshirt,
  FaStar,
  FaFire,
  FaGift,
  FaUsers,
  FaBriefcase,
  FaSun,
  FaPhone,
  FaEnvelope,
  FaClock,
  FaMapMarkerAlt,
  FaTruck,
  FaUndo,
  FaShieldAlt,
  FaCrown,
  FaArrowUp,
  FaChevronRight,
} from "react-icons/fa";
import { SiWhatsapp } from "react-icons/si";

export default function ModernFooter() {
  const [email, setEmail] = useState("");
  const [subscriptionMessage, setSubscriptionMessage] = useState("");
  const [isVisible, setIsVisible] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);

  // Scroll visibility for back-to-top button
  useEffect(() => {
    const handleScroll = () => {
      const scrolled = document.documentElement.scrollTop;
      const height =
        document.documentElement.scrollHeight -
        document.documentElement.clientHeight;
      const progress = (scrolled / height) * 100;
      setScrollProgress(progress);
      setIsVisible(scrolled > 300);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Animation for feature items on scroll
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("animate-in");
          }
        });
      },
      { threshold: 0.2 }
    );

    document
      .querySelectorAll(".feature-item")
      .forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  const handleSubscribe = (e) => {
    e.preventDefault();
    if (!email) {
      setSubscriptionMessage("الرجاء إدخال بريدك الإلكتروني");
      return;
    }
    if (!/\S+@\S+\.\S+/.test(email)) {
      setSubscriptionMessage("الرجاء إدخال بريد إلكتروني صحيح");
      return;
    }
    setSubscriptionMessage("تم الاشتراك بنجاح! شكراً لك.");
    setEmail("");
    setTimeout(() => setSubscriptionMessage(""), 3000);

    // Celebration animation
    const form = e.target.closest(".newsletter-form");
    if (form) {
      form.classList.add("celebrate");
      setTimeout(() => form.classList.remove("celebrate"), 1000);
    }
  };

  const handleLinkClick = (e) => {
    e.preventDefault();
    // Ripple effect
    const btn = e.currentTarget;
    const ripple = document.createElement("span");
    const rect = btn.getBoundingClientRect();
    const size = Math.max(rect.width, rect.height);
    const x = e.clientX - rect.left - size / 2;
    const y = e.clientY - rect.top - size / 2;

    ripple.style.cssText = `
      position: absolute;
      border-radius: 50%;
      background: rgba(194, 155, 105, 0.3);
      width: ${size}px;
      height: ${size}px;
      top: ${y}px;
      left: ${x}px;
      pointer-events: none;
      transform: scale(0);
      animation: ripple 0.6s linear;
    `;

    btn.appendChild(ripple);
    setTimeout(() => ripple.remove(), 600);
  };

  return (
    <footer className="modern-footer" dir="rtl">
      {/* Animated Background Elements */}
      <div className="animated-bg">
        <div className="bg-particle p1"></div>
        <div className="bg-particle p2"></div>
        <div className="bg-particle p3"></div>
        <div className="bg-particle p4"></div>
        <div className="bg-wave"></div>
      </div>

      {/* Top Section */}
      <div className="footer-top">
        <div className="footer-main">
          <div className="footer-brand">
            <h2 className="brand-name">
              <span className="text-gradient">بوابة أوبرا</span>
            </h2>
            <p className="brand-tagline">للعبايات الفاخرة والأزياء الراقية</p>
            <div className="social-links">
              <a
                href="#"
                className="social-link"
                aria-label="تويتر"
                onClick={handleLinkClick}
              >
                <FaTwitter className="social-icon" />
                <span className="social-hover">+</span>
              </a>
              <a
                href="https://www.instagram.com/opera_gate"
                className="social-link"
                aria-label="انستغرام"
                onClick={handleLinkClick}
              >
                <FaInstagram className="social-icon" />
                <span className="social-hover">+</span>
              </a>
              <a
                href="https://www.snapchat.com/add/opera_abaya"
                className="social-link"
                aria-label="سناب شات"
                onClick={handleLinkClick}
              >
                <FaSnapchatGhost className="social-icon" />
                <span className="social-hover">+</span>
              </a>
              <a
                href="https://www.tiktok.com/@opera_gate"
                className="social-link"
                aria-label="تيك توك"
                onClick={handleLinkClick}
              >
                <FaTiktok className="social-icon" />
                <span className="social-hover">+</span>
              </a>
            </div>
          </div>

          <div className="footer-columns">
            {/* Quick Links */}
            <div className="footer-column">
              <h3 className="column-title">
                <span className="title-underline">روابط سريعة</span>
              </h3>
              <ul className="footer-links">
                {[
                  { text: "الرئيسية", icon: <FaHome /> },
                  { text: "المنتجات", icon: <FaTshirt /> },
                  { text: "وصل حديثاً", icon: <FaStar /> },
                  { text: "الأكثر مبيعاً", icon: <FaFire /> },
                  { text: "العروض", icon: <FaGift /> },
                  { text: "من نحن", icon: <FaUsers /> },
                ].map((link, index) => (
                  <li key={index} style={{ animationDelay: `${index * 0.1}s` }}>
                    <a href="/" onClick={handleLinkClick}>
                      <span className="link-icon">{link.icon}</span>
                      <span className="link-text">{link.text}</span>
                      <span className="link-arrow">
                        <FaChevronRight />
                      </span>
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Categories */}
            <div className="footer-column">
              <h3 className="column-title">
                <span className="title-underline">التصنيفات</span>
              </h3>
              <ul className="footer-links">
                {[
                  { text: "عبايات", icon: <FaTshirt /> },
                  { text: "سهرة", icon: <FaStar /> },
                  { text: "عمل", icon: <FaBriefcase /> },
                  { text: "كاجوال", icon: <FaTshirt /> },
                  { text: "مطرزة", icon: <FaTshirt /> },
                  { text: "صيفية", icon: <FaSun /> },
                ].map((link, index) => (
                  <li
                    key={index}
                    style={{ animationDelay: `${index * 0.1 + 0.2}s` }}
                  >
                    <a href="/" onClick={handleLinkClick}>
                      <span className="link-icon">{link.icon}</span>
                      <span className="link-text">{link.text}</span>
                      <span className="link-arrow">
                        <FaChevronRight />
                      </span>
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Contact Info */}
            <div className="footer-column">
              <h3 className="column-title">
                <span className="title-underline">تواصل معنا</span>
              </h3>
              <div className="contact-info">
                <div className="contact-item" style={{ animationDelay: `0s` }}>
                  <span className="contact-icon">
                    <FaMapMarkerAlt />
                  </span>
                  <div className="contact-text">
                    <strong>العنوان:</strong>
                    <span>شارع الملك فهد، الرياض، السعودية</span>
                  </div>
                </div>
                <div
                  className="contact-item"
                  style={{ animationDelay: `0.1s` }}
                >
                  <span className="contact-icon">
                    <FaPhone />
                  </span>
                  <div className="contact-text">
                    <strong>الهاتف:</strong>
                    <a
                      href="https://wa.me/966549180094"
                      onClick={handleLinkClick}
                    >
                      +966549180094
                    </a>
                  </div>
                </div>
                <div
                  className="contact-item"
                  style={{ animationDelay: `0.2s` }}
                >
                  <span className="contact-icon">
                    <FaEnvelope />
                  </span>
                  <div className="contact-text">
                    <strong>البريد:</strong>
                    <a
                      href="mailto:abrabwabt@gmail.com"
                      onClick={handleLinkClick}
                    >
                      abrabwabt@gmail.com
                    </a>
                  </div>
                </div>
                <div
                  className="contact-item"
                  style={{ animationDelay: `0.3s` }}
                >
                  <span className="contact-icon">
                    <FaClock />
                  </span>
                  <div className="contact-text">
                    <strong>ساعات العمل:</strong>
                    <span>من 9 صباحاً إلى 11 مساءً</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Features Section */}
      <div className="footer-features">
        <div className="feature-item" style={{ animationDelay: `0s` }}>
          <div className="feature-icon-wrapper">
            <div className="feature-icon">
              <FaTruck />
            </div>
            <div className="icon-glow"></div>
          </div>
          <div className="feature-content">
            <h4>توصيل مجاني</h4>
            <p>لطلبات فوق 500 ريال</p>
          </div>
        </div>
        <div className="feature-item" style={{ animationDelay: `0.2s` }}>
          <div className="feature-icon-wrapper">
            <div className="feature-icon">
              <FaUndo />
            </div>
            <div className="icon-glow"></div>
          </div>
          <div className="feature-content">
            <h4>إرجاع سهل</h4>
            <p>خلال 14 يوم</p>
          </div>
        </div>
        <div className="feature-item" style={{ animationDelay: `0.4s` }}>
          <div className="feature-icon-wrapper">
            <div className="feature-icon">
              <FaShieldAlt />
            </div>
            <div className="icon-glow"></div>
          </div>
          <div className="feature-content">
            <h4>دفع آمن</h4>
            <p>حماية بنسبة 100%</p>
          </div>
        </div>
        <div className="feature-item" style={{ animationDelay: `0.6s` }}>
          <div className="feature-icon-wrapper">
            <div className="feature-icon">
              <FaCrown />
            </div>
            <div className="icon-glow"></div>
          </div>
          <div className="feature-content">
            <h4>جودة مضمونة</h4>
            <p>منتج أصلي 100%</p>
          </div>
        </div>
      </div>

      {/* Bottom Section */}
      <div className="footer-bottom">
        <div className="footer-bottom-content">
          <div className="copyright">
            <span className="copyright-text">
              © 2026 بوابة أوبرا . جميع الحقوق محفوظة.
            </span>
            <div className="copyright-glow"></div>
          </div>

          <div className="footer-links-bottom">
            {[
              "سياسة الخصوصية",
              "الشروط والأحكام",
              "سياسة الشحن",
              "سياسة الإرجاع",
              "الأسئلة الشائعة",
            ].map((text, index) => (
              <a
                key={index}
                href="/"
                className="footer-link-bottom"
                onClick={handleLinkClick}
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                {text}
              </a>
            ))}
          </div>
        </div>
      </div>

      {/* Scroll Progress Bar */}
      <div
        className="scroll-progress"
        style={{ width: `${scrollProgress}%` }}
      ></div>

      {/* Animated Back to Top Button */}
      <button
        className={`back-to-top ${isVisible ? "visible" : ""}`}
        onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
        aria-label="العودة إلى الأعلى"
      >
        <span className="arrow-up">
          <FaArrowUp />
        </span>
        <span className="pulse-ring"></span>
        <span className="pulse-ring ring-2"></span>
      </button>
    </footer>
  );
}
