import React, { useContext } from "react";
import { Link } from "react-router-dom";
import { CartContext } from "../../../Components/CartContext/CartContext";
import "./Cart.scss";

const Cart = () => {
  const {
    cartItems,
    removeFromCart,
    updateQuantity,
    clearCart,
    getCartTotal,
    getCartItemCount,
  } = useContext(CartContext);

  // Handle undefined cartItems
  const safeCartItems = cartItems || {};

  // Convert cartItems object to array for rendering
  const cartItemsArray = Object.keys(safeCartItems).map((productId) => ({
    id: productId,
    ...safeCartItems[productId],
  }));

  // Calculate total price (in a real app, you'd get this from your products data)
  const calculateTotal = () => {
    return cartItemsArray.reduce((total, item) => {
      // In real app, fetch product price from your database/state
      const price = 100; // Example price
      return total + price * (item.quantity || 0);
    }, 0);
  };

  return (
    <div className="cart-page" dir="rtl">
      <div className="container">
        <h1 className="cart-title">سلة التسوق</h1>

        {cartItemsArray.length === 0 ? (
          <div className="empty-cart">
            <div className="empty-cart-icon">🛒</div>
            <h2>سلة التسوق فارغة</h2>
            <p>لم تقم بإضافة أي منتجات إلى سلة التسوق بعد.</p>
            <Link to="/products" className="continue-shopping-btn">
              تصفح المنتجات
            </Link>
          </div>
        ) : (
          <>
            <div className="cart-header">
              <span>العناصر في السلة: {getCartItemCount()}</span>
              <button onClick={clearCart} className="clear-cart-btn">
                تفريغ السلة
              </button>
            </div>

            <div className="cart-items">
              {cartItemsArray.map((item) => (
                <div key={item.id} className="cart-item">
                  <div className="item-image">
                    {/* In real app, use actual product image */}
                    <div className="placeholder-image">📦</div>
                  </div>

                  <div className="item-details">
                    <h3 className="item-title">منتج #{item.id}</h3>
                    {item.options?.color && (
                      <p className="item-option">اللون: {item.options.color}</p>
                    )}
                    {item.options?.size && (
                      <p className="item-option">المقاس: {item.options.size}</p>
                    )}
                  </div>

                  <div className="item-quantity">
                    <button
                      onClick={() =>
                        updateQuantity(item.id, (item.quantity || 1) - 1)
                      }
                      className="quantity-btn"
                    >
                      -
                    </button>
                    <span className="quantity">{item.quantity || 1}</span>
                    <button
                      onClick={() =>
                        updateQuantity(item.id, (item.quantity || 1) + 1)
                      }
                      className="quantity-btn"
                    >
                      +
                    </button>
                  </div>

                  <div className="item-price">
                    {/* In real app, use actual price */}
                    {(100 * (item.quantity || 1)).toFixed(2)} ر.س
                  </div>

                  <button
                    onClick={() => removeFromCart(item.id)}
                    className="remove-item-btn"
                  >
                    ❌
                  </button>
                </div>
              ))}
            </div>

            <div className="cart-summary">
              <div className="summary-item">
                <span>عدد المنتجات:</span>
                <span>{getCartItemCount()}</span>
              </div>
              <div className="summary-item">
                <span>مجموع العناصر:</span>
                <span>{cartItemsArray.length}</span>
              </div>
              <div className="summary-item total">
                <span>الإجمالي:</span>
                <span>{calculateTotal().toFixed(2)} ر.س</span>
              </div>

              <div className="cart-actions">
                <Link to="/products" className="continue-shopping">
                  ← متابعة التسوق
                </Link>
                <button className="checkout-btn">إتمام الشراء</button>
              </div>
            </div>
          </>
        )}
      </div>
    </div>
  );
};

export default Cart;
