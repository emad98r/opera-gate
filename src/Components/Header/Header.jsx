import React, { useState, useEffect, useContext } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { ShoppingBag, User, Menu, X, Search, ChevronDown } from "lucide-react";
import { CartContext } from "../CartContext/CartContext";
import "./Header.scss";

const Header = () => {
  const { cartItems } = useContext(CartContext);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState(null);
  const location = useLocation();
  const navigate = useNavigate();
  const [searchQuery, setSearchQuery] = useState("");

  // Navigation items
  const navItems = [
    { path: "/", label: "الرئيسية" },
    {
      path: "#",
      label: "المنتجات",
      dropdown: [
        { path: "/products?category=all", label: "جميع المنتجات" },
        { path: "/products?category=abayas", label: "عبايات" },
        { path: "/products?category=shoes", label: "أحذية" },
        { path: "/products?category=accessories", label: "إكسسوارات" },
      ],
    },
    { path: "/new-arrivals", label: "وصل حديثاً" },
    { path: "/best-sellers", label: "الأكثر مبيعاً" },
    { path: "/offers", label: "العروض" },
    { path: "/about", label: "من نحن" },
    { path: "/contact", label: "اتصل بنا" },
  ];

  // Cart item count
  const cartItemCount = cartItems
    ? Object.values(cartItems).reduce(
        (total, item) => total + (item?.quantity || 0),
        0
      )
    : 0;

  // Handle scroll effect
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Close menu when route changes
  useEffect(() => {
    setIsMenuOpen(false);
    setIsSearchOpen(false);
    setActiveDropdown(null);
  }, [location.pathname]);

  // Close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (e) => {
      if (
        !e.target.closest(".dropdown") &&
        !e.target.closest(".dropdown-toggle")
      ) {
        setActiveDropdown(null);
      }
    };
    document.addEventListener("click", handleClickOutside);
    return () => document.removeEventListener("click", handleClickOutside);
  }, []);

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
    setIsSearchOpen(false);
  };

  const toggleSearch = () => {
    setIsSearchOpen(!isSearchOpen);
    setIsMenuOpen(false);
    // Focus on search input when opened
    if (!isSearchOpen) {
      setTimeout(() => {
        document.querySelector(".search-input, .mobile-search-input")?.focus();
      }, 100);
    }
  };

  const handleSearch = (e) => {
    e.preventDefault();
    const searchTerm = searchQuery.trim();
    if (searchTerm) {
      navigate(`/search?q=${encodeURIComponent(searchTerm)}`);
      setSearchQuery("");
      setIsSearchOpen(false);
    }
  };

  const handleSearchChange = (e) => {
    setSearchQuery(e.target.value);
  };

  return (
    <>
      <header className={`header ${isScrolled ? "scrolled" : ""}`}>
        <div className="container">
          <div className="header-content">
            {/* Left: Logo */}
            <div className="logo-container">
              <Link to="/" className="logo">
                <div className="logo-content">
                  <span className="logo-text">بوابة أوبرا</span>
                  <span className="logo-sub">للعبايات الفاخرة</span>
                </div>
              </Link>
            </div>

            {/* Center: Desktop Navigation */}
            <nav className="desktop-nav">
              <ul className="nav-list">
                {navItems.map((item, index) => (
                  <li
                    key={index}
                    className={`nav-item ${
                      item.dropdown ? "has-dropdown" : ""
                    } ${location.pathname === item.path ? "active" : ""}`}
                    onMouseEnter={() =>
                      item.dropdown && setActiveDropdown(index)
                    }
                    onMouseLeave={() =>
                      item.dropdown && setActiveDropdown(null)
                    }
                  >
                    <Link
                      to={item.path}
                      className="nav-link"
                      onClick={(e) => {
                        if (item.dropdown) {
                          e.preventDefault();
                          setActiveDropdown(
                            activeDropdown === index ? null : index
                          );
                        }
                      }}
                    >
                      {item.label}
                      {item.dropdown && (
                        <ChevronDown size={16} className="dropdown-icon" />
                      )}
                    </Link>

                    {item.dropdown && activeDropdown === index && (
                      <div className="dropdown-menu">
                        {item.dropdown.map((subItem, subIndex) => (
                          <Link
                            key={subIndex}
                            to={subItem.path}
                            className="dropdown-item"
                            onClick={() => setActiveDropdown(null)}
                          >
                            {subItem.label}
                          </Link>
                        ))}
                      </div>
                    )}
                  </li>
                ))}
              </ul>
            </nav>

            {/* Right: Icons and Actions */}
            <div className="header-actions">
              {/* Desktop Search - Always visible on desktop */}
              <div className="desktop-search-container">
                <form onSubmit={handleSearch} className="search-form">
                  <input
                    type="text"
                    name="search"
                    value={searchQuery}
                    onChange={handleSearchChange}
                    placeholder="ابحث عن منتج..."
                    className="search-input"
                  />
                  <button
                    type="submit"
                    className="search-button"
                    aria-label="بحث"
                  >
                    <Search size={20} />
                  </button>
                </form>
              </div>

              {/* Mobile Search Toggle - Hidden on desktop */}
              <button
                className="search-toggle"
                onClick={toggleSearch}
                aria-label="بحث"
              >
                <Search size={22} />
              </button>

              {/* User Account */}
              <Link to="/account" className="action-btn" aria-label="حسابي">
                <User size={22} />
              </Link>

              {/* Cart */}
              <Link
                to="/cart"
                className="action-btn cart-btn"
                aria-label="سلة التسوق"
              >
                <ShoppingBag size={22} />
                {cartItemCount > 0 && (
                  <span className="cart-badge">{cartItemCount}</span>
                )}
              </Link>

              {/* Mobile Menu Toggle - Hidden on desktop, shown on mobile */}
              <button
                className="menu-toggle"
                onClick={toggleMenu}
                aria-label="القائمة"
                aria-expanded={isMenuOpen}
              >
                {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Search Bar - Hidden on desktop */}
        <div className={`mobile-search ${isSearchOpen ? "open" : ""}`}>
          <div className="container">
            <form onSubmit={handleSearch} className="mobile-search-form">
              <input
                type="text"
                name="search"
                value={searchQuery}
                onChange={handleSearchChange}
                placeholder="ابحث عن منتج..."
                className="mobile-search-input"
              />
              <button
                type="submit"
                className="mobile-search-button"
                aria-label="بحث"
              >
                <Search size={20} />
              </button>
              <button
                type="button"
                className="close-search"
                onClick={() => setIsSearchOpen(false)}
                aria-label="إغلاق البحث"
              >
                <X size={20} />
              </button>
            </form>
          </div>
        </div>
      </header>

      {/* Mobile Menu */}
      <div className={`mobile-menu ${isMenuOpen ? "open" : ""}`}>
        <div className="mobile-menu-header">
          <div className="mobile-menu-logo">
            <span className="logo-text">بوابة أوبرا</span>
            <span className="logo-sub">للعبايات الفاخرة</span>
          </div>
          <button
            className="close-menu"
            onClick={toggleMenu}
            aria-label="إغلاق القائمة"
          >
            <X size={24} />
          </button>
        </div>

        <div className="mobile-menu-content">
          <ul className="mobile-nav-list">
            {navItems.map((item, index) => (
              <li key={index} className="mobile-nav-item">
                {item.dropdown ? (
                  <div className="mobile-dropdown">
                    <div
                      className="mobile-dropdown-header"
                      onClick={() => {
                        const dropdownContent = document.querySelector(
                          `.mobile-dropdown:nth-child(${
                            index + 1
                          }) .mobile-dropdown-content`
                        );
                        dropdownContent?.classList.toggle("open");
                      }}
                    >
                      <span className="mobile-nav-label">{item.label}</span>
                      <ChevronDown size={16} className="dropdown-arrow" />
                    </div>
                    <div className="mobile-dropdown-content">
                      {item.dropdown.map((subItem, subIndex) => (
                        <Link
                          key={subIndex}
                          to={subItem.path}
                          className="mobile-dropdown-item"
                          onClick={toggleMenu}
                        >
                          {subItem.label}
                        </Link>
                      ))}
                    </div>
                  </div>
                ) : (
                  <Link
                    to={item.path}
                    className={`mobile-nav-link ${
                      location.pathname === item.path ? "active" : ""
                    }`}
                    onClick={toggleMenu}
                  >
                    {item.label}
                  </Link>
                )}
              </li>
            ))}
          </ul>

          <div className="mobile-menu-footer">
            <div className="mobile-actions">
              <Link
                to="/account"
                className="mobile-action-btn"
                onClick={toggleMenu}
              >
                <User size={20} />
                <span>حسابي</span>
              </Link>
              <Link
                to="/cart"
                className="mobile-action-btn"
                onClick={toggleMenu}
              >
                <ShoppingBag size={20} />
                <span>السلة</span>
                {cartItemCount > 0 && (
                  <span className="mobile-cart-badge">{cartItemCount}</span>
                )}
              </Link>
            </div>
          </div>
        </div>
      </div>

      {/* Overlay */}
      {(isMenuOpen || isSearchOpen) && (
        <div
          className="overlay"
          onClick={() => {
            setIsMenuOpen(false);
            setIsSearchOpen(false);
          }}
        />
      )}
    </>
  );
};

export default Header;
