import React, { useState, useEffect } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import "./NavBar.scss";

// React Icons (only essential ones)
import {
  FaShoppingCart,
  FaUser,
  FaSearch,
  FaBars,
  FaTimes,
} from "react-icons/fa";

export default function CleanModernNavbar() {
  const location = useLocation();
  const navigate = useNavigate();
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState(null);
  const [cartItems, setCartItems] = useState(0); // Start with 0 items

  // UPDATED: Navigation items - simplified "المنتجات" without dropdown
  const navItems = [
    { path: "/", label: "الرئيسية" },
    { path: "/products", label: "المنتجات" }, // Simple link without dropdown
    { path: "/new-arrivals", label: "وصل حديثاً" },
    { path: "/best-sellers", label: "الأكثر مبيعاً" },
    { path: "/offers", label: "العروض" },
    { path: "/about", label: "من نحن" },
    { path: "/contact", label: "اتصل بنا" },
  ];

  // User menu items
  const userMenuItems = [
    { label: "حسابي", path: "/account" },
    { label: "طلباتي", path: "/orders" },
    { label: "الإعدادات", path: "/settings" },
  ];

  // Scroll effect
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Close mobile menu when route changes
  useEffect(() => {
    setIsOpen(false);
    setActiveDropdown(null);
  }, [location.pathname]);

  // Close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (e) => {
      if (
        !e.target.closest(".nav-dropdown") &&
        !e.target.closest(".dropdown-trigger")
      ) {
        setActiveDropdown(null);
      }
    };
    document.addEventListener("click", handleClickOutside);
    return () => document.removeEventListener("click", handleClickOutside);
  }, []);

  // Load cart items from localStorage or context (in real app)
  useEffect(() => {
    // Simulate loading cart items
    const savedCartItems = localStorage.getItem("cartItems");
    if (savedCartItems) {
      setCartItems(parseInt(savedCartItems));
    } else {
      setCartItems(0);
    }
  }, []);

  const handleSearch = (e) => {
    e.preventDefault();
    const searchInput = e.target.search.value;
    if (searchInput.trim()) {
      navigate(`/search?q=${encodeURIComponent(searchInput)}`);
      e.target.reset();
    }
  };

  const addToCart = () => {
    const newCount = cartItems + 1;
    setCartItems(newCount);
    localStorage.setItem("cartItems", newCount);
  };

  const clearCart = () => {
    setCartItems(0);
    localStorage.removeItem("cartItems");
  };

  return (
    <nav
      className={`clean-modern-navbar ${isScrolled ? "scrolled" : ""}`}
      dir="rtl"
    >
      {/* Main Navbar */}
      <div className="nav-main">
        <div className="container">
          <div className="nav-content">
            {/* Logo */}
            <div className="nav-logo">
              <Link to="/" className="logo-link">
                <div className="logo-text">
                  <span className="logo-main">بوابة أوبرا</span>
                  <span className="logo-sub">للعبايات الفاخرة</span>
                </div>
              </Link>
            </div>

            {/* Desktop Navigation - Simplified */}
            <div className="nav-links">
              {navItems.map((item, index) => (
                <div
                  key={index}
                  className={`nav-item ${
                    location.pathname === item.path ||
                    (item.path === "/products" &&
                      location.pathname.startsWith("/products"))
                      ? "active"
                      : ""
                  }`}
                >
                  <Link to={item.path} className="nav-link">
                    <span className="nav-label">{item.label}</span>
                  </Link>
                </div>
              ))}
            </div>

            {/* Action Buttons */}
            <div className="nav-actions">
              {/* Search */}
              <div className="search-container">
                <form onSubmit={handleSearch} className="search-form">
                  <input
                    type="text"
                    name="search"
                    placeholder="ابحث عن منتج..."
                    className="search-input"
                  />
                  <button type="submit" className="search-btn">
                    <FaSearch />
                  </button>
                </form>
              </div>

              {/* Cart */}
              <div className="cart-container">
                <Link to="/cart" className="nav-action-btn cart-btn">
                  <FaShoppingCart />
                  {cartItems > 0 && (
                    <span className="cart-count">{cartItems}</span>
                  )}
                </Link>
              </div>

              {/* User Account */}
              <div className="user-menu">
                <button
                  className="nav-action-btn user-btn"
                  onClick={() =>
                    setActiveDropdown(activeDropdown === "user" ? null : "user")
                  }
                >
                  <FaUser />
                </button>
                {activeDropdown === "user" && (
                  <div className="user-dropdown">
                    {userMenuItems.map((menuItem, index) => (
                      <Link
                        key={index}
                        to={menuItem.path}
                        className="user-dropdown-item"
                      >
                        {menuItem.label}
                      </Link>
                    ))}
                    <div className="user-dropdown-divider"></div>
                    <button className="logout-btn">تسجيل الخروج</button>
                  </div>
                )}
              </div>

              {/* Mobile Menu Toggle */}
              <button
                className="mobile-toggle"
                onClick={() => setIsOpen(!isOpen)}
              >
                {isOpen ? <FaTimes /> : <FaBars />}
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      <div className={`mobile-menu ${isOpen ? "open" : ""}`}>
        <div className="mobile-menu-content">
          {/* Mobile Search */}
          <form onSubmit={handleSearch} className="mobile-search-form">
            <input
              type="text"
              name="search"
              placeholder="ابحث عن منتج..."
              className="mobile-search-input"
            />
            <button type="submit" className="mobile-search-btn">
              <FaSearch />
            </button>
          </form>

          {/* Mobile Navigation - Simplified */}
          <div className="mobile-nav-links">
            {navItems.map((item, index) => (
              <div key={index} className="mobile-nav-item">
                <Link
                  to={item.path}
                  className={`mobile-nav-link ${
                    location.pathname === item.path ||
                    (item.path === "/products" &&
                      location.pathname.startsWith("/products"))
                      ? "active"
                      : ""
                  }`}
                  onClick={() => setIsOpen(false)}
                >
                  <span className="mobile-nav-label">{item.label}</span>
                </Link>
              </div>
            ))}
          </div>

          {/* Mobile User Menu */}
          <div className="mobile-user-menu">
            <div className="mobile-user-links">
              <Link to="/account" className="mobile-user-link">
                <FaUser />
                <span>حسابي</span>
              </Link>
              <Link to="/cart" className="mobile-user-link">
                <FaShoppingCart />
                <span>السلة</span>
                {cartItems > 0 && (
                  <span className="mobile-cart-count">{cartItems}</span>
                )}
              </Link>
            </div>
          </div>
        </div>
      </div>
    </nav>
  );
}
