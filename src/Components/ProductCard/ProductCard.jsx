import React, { useState, useEffect } from "react";
import { useCart } from "../CartContext/CartContext";
import { useNavigate } from "react-router-dom";
import "./ProductCard.scss";
import PriceIcon from "../../assets/Images/price tage.svg"; // Add this line

export default function ProductCard({ product }) {
  const navigate = useNavigate();
  const { addToCart } = useCart();
  const [currentImageIndex, setCurrentImageIndex] = useState(0);

  if (!product) return null;

  // Destructure with fallbacks for both data structures
  const {
    brand = "",
    title,
    code = "",
    description = "",
    oldPrice,
    newPrice,
    price, // Fallback for single price
    images,
  } = product;

  // Auto-rotate images every 3 seconds
  useEffect(() => {
    if (!images || images.length <= 1) return;

    const interval = setInterval(() => {
      setCurrentImageIndex((prevIndex) =>
        prevIndex === images.length - 1 ? 0 : prevIndex + 1
      );
    }, 3000);

    return () => clearInterval(interval);
  }, [images]);

  // Handle manual image navigation
  const goToImage = (index) => {
    setCurrentImageIndex(index);
  };

  const handleAddToCart = (e) => {
    e.stopPropagation(); // Prevent triggering product click

    // Make sure we're passing the correct parameters to addToCart
    if (addToCart && id) {
      addToCart(id, 1, {}); // Pass product ID, quantity 1, empty options
    }
  };

  // Calculate discount percentage if oldPrice exists
  const discountPercentage = oldPrice
    ? Math.round(((oldPrice - newPrice) / oldPrice) * 100)
    : 0;

  return (
    <div className="product-card" dir="rtl">
      <div className="image-section">
        <div className="image-wrapper">
          <img
            src={images[currentImageIndex]}
            alt={`${title} - Image ${currentImageIndex + 1}`}
            className="product-image"
          />

          {/* Discount badge */}
          {discountPercentage > 0 && (
            <div className="discount-badge">{discountPercentage}% خصم</div>
          )}
        </div>

        {/* Image navigation dots */}
        {images.length > 1 && (
          <div className="image-dots">
            {images.map((_, index) => (
              <button
                key={index}
                className={`dot ${index === currentImageIndex ? "active" : ""}`}
                onClick={() => goToImage(index)}
                aria-label={`View image ${index + 1}`}
              />
            ))}
          </div>
        )}
      </div>

      <div className="product-info">
        {/* Brand and code */}
        {(brand || code) && (
          <div className="product-meta">
            {brand && <span className="brand">{brand}</span>}
            {code && <span className="code">كود: {code}</span>}
          </div>
        )}

        {/* Title */}
        <h3 className="product-title">{title}</h3>

        {/* Description */}
        {description && <p className="product-description">{description}</p>}

        <div className="pricing">
          {oldPrice ? (
            // Dual price display (with discount)
            <>
              <div className="price-container">
                <span className="old-price">
                  {oldPrice.toFixed(2)}
                  <img src={PriceIcon} alt="ر.س" className="price-icon" />
                </span>
                <span className="new-price">
                  {newPrice.toFixed(2)}
                  <img src={PriceIcon} alt="ر.س" className="price-icon" />
                </span>
              </div>
              {/* {discountPercentage > 0 && (
                // <span className="discount-text">
                //   وفرت {(oldPrice - newPrice).toFixed(2)}
                //   <img src={PriceIcon} alt="ر.س" className="price-icon small" />
                // </span>
              )} */}
            </>
          ) : (
            // Single price display
            <div className="single-price">
              {price.toFixed(2)}
              <img src={PriceIcon} alt="ر.س" className="price-icon" />
            </div>
          )}
        </div>

        {/* Action button */}
        <button className="add-to-cart-btn" onClick={handleAddToCart}>
          أضف إلى السلة
        </button>
      </div>
    </div>
  );
}
