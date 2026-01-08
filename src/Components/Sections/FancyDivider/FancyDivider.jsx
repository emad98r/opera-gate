import React from "react";
import "./FancyDivider.scss";

// Import your local images
import p1Image from "../../../assets/Images/p1.jpg";
import p2Image from "../../../assets/Images/p2.jpg";
import p3Image from "../../../assets/Images/p3.jpg";
import p4Image from "../../../assets/Images/p4.jpg";

export default function FourImageGallery() {
  const galleryItems = [
    {
      id: 1,
      image: p1Image, // Use imported image variable
      mainText: "فاصلت",
      subText: "فاخرة, متنوعة",
    },
    {
      id: 2,
      image: p2Image,
      mainText: "أنيقة",
      subText: "عصرية, راقية",
    },
    {
      id: 3,
      image: p3Image,
      mainText: "نظرياً",
      subText: "ثانة, متآلفة",
    },
    {
      id: 4,
      image: p4Image,
      mainText: "متميزة",
      subText: "فريدة, خاصة",
    },
  ];

  return (
    <div className="four-image-gallery" dir="rtl">
      <div className="gallery-header">
        <h2 className="section-title">معرض الفخامة</h2>
        <p className="section-subtitle">تصاميم تجمع بين الأصالة والحداثة</p>
      </div>

      <div className="gallery-grid">
        {galleryItems.map((item) => (
          <div className="gallery-item" key={item.id}>
            <div className="image-container">
              <img
                src={item.image}
                alt={`Gallery ${item.id} - ${item.mainText}`}
                className="gallery-image"
                loading="lazy"
              />

              {/* Text overlay */}
              <div className="text-overlay">
                <h3 className="overlay-main-text">{item.mainText}</h3>
                <p className="overlay-sub-text">{item.subText}</p>
              </div>

              {/* Hover effect layer */}
              <div className="hover-overlay">
                <div className="hover-content">
                  <span className="hover-icon">👁️</span>
                  <span className="hover-text">عرض التفاصيل</span>
                </div>
              </div>

              {/* Decorative corner elements */}
              <div className="corner-decor top-left"></div>
              <div className="corner-decor top-right"></div>
              <div className="corner-decor bottom-left"></div>
              <div className="corner-decor bottom-right"></div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
