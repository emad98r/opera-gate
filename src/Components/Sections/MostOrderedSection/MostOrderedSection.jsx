import React from "react";
import ProductCard from "../../../Components/ProductCard/ProductCard";
import "./MostOrderedSection.scss";

// Import images at the top
import p1Image from "../../../assets/Images/p1.jpg";
import p2Image from "../../../assets/Images/p2.jpg";
import p3Image from "../../../assets/Images/p3.jpg";
import p4Image from "../../../assets/Images/p4.jpg";
import p5Image from "../../../assets/Images/p5.jpg";

export default function MostOrderedSection() {
  // 8 most ordered products with imported images
  const mostOrderedProducts = [
    {
      id: 1,
      title: "عباية فاخرة مطرزة بالذهب",
      description: "خامة ساتان فاخرة مع تطريز ذهبي",
      oldPrice: 450,
      newPrice: 349,
      images: [p1Image, p2Image, p3Image],
      brand: "لوكس",
      code: "M001",
    },
    {
      id: 2,
      title: "عباية كلاسيكية سوداء",
      description: "تصميم بسيط وأنيق للمناسبات الرسمية",
      oldPrice: 320,
      newPrice: 269,
      images: [p2Image, p1Image, p4Image],
      brand: "إليجان",
      code: "M002",
    },
    {
      id: 3,
      title: "عباية شيفون مطرزة",
      description: "خامة شيفون خفيفة مع زخارف تقليدية",
      oldPrice: 380,
      newPrice: 299,
      images: [p3Image, p2Image, p5Image],
      brand: "أرابيسك",
      code: "M003",
    },
    {
      id: 4,
      title: "عباية كاجوال قطيفة",
      description: "مناسبة للشتاء مع تفاصيل دافئة",
      oldPrice: 420,
      newPrice: 329,
      images: [p4Image, p3Image, p1Image],
      brand: "ونتر",
      code: "M004",
    },
    {
      id: 5,
      title: "عباية سهرة ملكية",
      description: "تصميم ملكي مع أحجار كريستالية",
      oldPrice: 550,
      newPrice: 449,
      images: [p5Image, p1Image, p4Image],
      brand: "رويال",
      code: "M005",
    },
    {
      id: 6,
      title: "عباية صيفية خفيفة",
      description: "قطن مصري عالي الجودة للصيف",
      oldPrice: 280,
      newPrice: 219,
      images: [p1Image, p4Image, p3Image],
      brand: "صيفي",
      code: "M006",
    },
    {
      id: 7,
      title: "عباية عمل مودرن",
      description: "تصميم عصري يناسب بيئة العمل",
      oldPrice: 360,
      newPrice: 289,
      images: [p2Image, p5Image, p3Image],
      brand: "مودرن",
      code: "M007",
    },
    {
      id: 8,
      title: "عباية سواريه فاخرة",
      description: "للمناسبات الخاصة والسهرات",
      oldPrice: 500,
      newPrice: 399,
      images: [p3Image, p1Image, p5Image],
      brand: "غالا",
      code: "M008",
    },
  ];

  return (
    <section className="most-ordered-section" dir="rtl">
      <div className="section-header">
        <h2 className="section-title">الأكثر طلباً</h2>
        <p className="section-subtitle">
          منتجاتنا الأكثر شعبية وطلباً من العملاء
        </p>
        <div className="header-decoration">
          <div className="decoration-line"></div>
          <div className="decoration-dot"></div>
          <div className="decoration-line"></div>
        </div>
      </div>

      <div className="products-grid">
        {mostOrderedProducts.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>

      <div className="section-footer">
        <button className="view-all-btn">
          عرض جميع المنتجات
          <span className="btn-icon">←</span>
        </button>
      </div>
    </section>
  );
}
