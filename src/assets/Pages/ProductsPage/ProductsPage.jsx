import React, { useState, useEffect } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import ProductCard from "../../../Components/ProductCard/ProductCard";
import {
  ChevronLeft,
  ChevronRight,
  Filter,
  X,
  Star,
  TrendingUp,
  Clock,
  Tag,
} from "lucide-react";
import "./ProductsPage.scss";

// Mock product data - In a real app, this would come from an API
const mockProducts = [
  {
    id: 1,
    title: "عباية سوداء بتطريز ذهبي",
    brand: "بوابة أوبرا",
    code: "OPA-001",
    description: "عباية سوداء فاخرة بتطريز ذهبي يدوي على الأكمام والأطراف",
    oldPrice: 450,
    newPrice: 349,
    price: 349,
    images: [
      "https://images.unsplash.com/photo-1567401893414-76b7b1e5a7a5?w=800&h=1000&fit=crop",
      "https://images.unsplash.com/photo-1515372039744-b8f02a3ae446?w=800&h=1000&fit=crop",
    ],
    category: "abayas",
    rating: 4.8,
    reviews: 128,
    isNew: true,
    isBestSeller: true,
    stock: 15,
  },
  {
    id: 2,
    title: "عباية بيضاء كلاسيكية",
    brand: "بوابة أوبرا",
    code: "OPA-002",
    description: "عباية بيضاء كلاسيكية بسيطة وأنيقة",
    price: 299,
    images: [
      "https://images.unsplash.com/photo-1490481651871-ab68de25d43d?w=800&h=1000&fit=crop",
    ],
    category: "abayas",
    rating: 4.5,
    reviews: 89,
    isNew: false,
    isBestSeller: false,
    stock: 10,
  },
  {
    id: 3,
    title: "عباية كحلية مطرزة",
    brand: "بوابة أوبرا",
    code: "OPA-003",
    description: "عباية كحلية بتطريز فضي على الحواف",
    oldPrice: 520,
    newPrice: 399,
    price: 399,
    images: [
      "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=800&h=1000&fit=crop",
    ],
    category: "abayas",
    rating: 4.9,
    reviews: 156,
    isNew: true,
    isBestSeller: true,
    stock: 8,
  },
  {
    id: 4,
    title: "عباية رمادية أنيقة",
    brand: "بوابة أوبرا",
    code: "OPA-004",
    description: "عباية رمادية بأكمام واسعة وتصميم عصري",
    price: 329,
    images: [
      "https://images.unsplash.com/photo-1585487000160-6eb9ce6b5a74?w=800&h=1000&fit=crop",
    ],
    category: "abayas",
    rating: 4.3,
    reviews: 67,
    isNew: false,
    isBestSeller: false,
    stock: 20,
  },
  {
    id: 5,
    title: "حذاء نسائي مخملي أسود",
    brand: "بوابة أوبرا",
    code: "SHO-001",
    description: "حذاء نسائي مخملي أسود مع كعب متوسط",
    price: 199,
    images: [
      "https://images.unsplash.com/photo-1543163521-1bf539c55dd2?w=800&h=1000&fit=crop",
    ],
    category: "shoes",
    rating: 4.6,
    reviews: 45,
    isNew: true,
    isBestSeller: false,
    stock: 25,
  },
  {
    id: 6,
    title: "حقيبة يد جلدية",
    brand: "بوابة أوبرا",
    code: "ACC-001",
    description: "حقيبة يد جلدية باللون البيج مع سلسلة ذهبية",
    oldPrice: 350,
    newPrice: 279,
    price: 279,
    images: [
      "https://images.unsplash.com/photo-1584917865442-de89df76afd3?w=800&h=1000&fit=crop",
    ],
    category: "accessories",
    rating: 4.7,
    reviews: 92,
    isNew: true,
    isBestSeller: true,
    stock: 12,
  },
  {
    id: 7,
    title: "عباية سوداء خفيفة",
    brand: "بوابة أوبرا",
    code: "OPA-005",
    description: "عباية سوداء خفيفة للصيف بتصميم مريح",
    price: 279,
    images: [
      "https://images.unsplash.com/photo-1523381210434-271e8be1f52b?w=800&h=1000&fit=crop",
    ],
    category: "abayas",
    rating: 4.4,
    reviews: 78,
    isNew: true,
    isBestSeller: false,
    stock: 18,
  },
  {
    id: 8,
    title: "سوار كريستال فاخر",
    brand: "بوابة أوبرا",
    code: "ACC-002",
    description: "سوار كريستال فاخر مع تفاصيل ذهبية",
    price: 129,
    images: [
      "https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?w=800&h=1000&fit=crop",
    ],
    category: "accessories",
    rating: 4.2,
    reviews: 34,
    isNew: false,
    isBestSeller: false,
    stock: 30,
  },
];

// Categories from the navigation
const categories = [
  { id: "all", label: "جميع المنتجات", icon: "📦", count: mockProducts.length },
  {
    id: "abayas",
    label: "عبايات",
    icon: "👗",
    count: mockProducts.filter((p) => p.category === "abayas").length,
  },
  {
    id: "shoes",
    label: "أحذية",
    icon: "👠",
    count: mockProducts.filter((p) => p.category === "shoes").length,
  },
  {
    id: "accessories",
    label: "إكسسوارات",
    icon: "💎",
    count: mockProducts.filter((p) => p.category === "accessories").length,
  },
];

// Sorting options
const sortOptions = [
  { id: "default", label: "الترتيب الافتراضي" },
  { id: "newest", label: "الأحدث" },
  { id: "price-low", label: "السعر: من الأقل للأعلى" },
  { id: "price-high", label: "السعر: من الأعلى للأقل" },
  { id: "rating", label: "الأعلى تقييماً" },
  { id: "best-selling", label: "الأكثر مبيعاً" },
];

const ProductsPage = () => {
  const location = useLocation();
  const navigate = useNavigate();

  // Get category from URL query parameter
  const queryParams = new URLSearchParams(location.search);
  const categoryParam = queryParams.get("category") || "all";
  const searchQuery = queryParams.get("q") || "";

  // State
  const [products, setProducts] = useState(mockProducts);
  const [filteredProducts, setFilteredProducts] = useState(mockProducts);
  const [selectedCategory, setSelectedCategory] = useState(categoryParam);
  const [sortBy, setSortBy] = useState("default");
  const [showFilters, setShowFilters] = useState(false);
  const [priceRange, setPriceRange] = useState([0, 1000]);
  const [currentPage, setCurrentPage] = useState(1);
  const [searchInput, setSearchInput] = useState(searchQuery);

  // Items per page
  const itemsPerPage = 8;

  // Calculate pagination
  const totalPages = Math.ceil(filteredProducts.length / itemsPerPage);
  const startIndex = (currentPage - 1) * itemsPerPage;
  const endIndex = startIndex + itemsPerPage;
  const currentProducts = filteredProducts.slice(startIndex, endIndex);

  // Filter and sort products
  useEffect(() => {
    let filtered = [...products];

    // Filter by category
    if (selectedCategory !== "all") {
      filtered = filtered.filter(
        (product) => product.category === selectedCategory
      );
    }

    // Filter by search query
    if (searchInput) {
      filtered = filtered.filter(
        (product) =>
          product.title.toLowerCase().includes(searchInput.toLowerCase()) ||
          product.description
            .toLowerCase()
            .includes(searchInput.toLowerCase()) ||
          product.brand.toLowerCase().includes(searchInput.toLowerCase())
      );
    }

    // Filter by price range
    filtered = filtered.filter((product) => {
      const price = product.newPrice || product.price;
      return price >= priceRange[0] && price <= priceRange[1];
    });

    // Sort products
    switch (sortBy) {
      case "newest":
        filtered.sort((a, b) => (b.isNew ? 1 : 0) - (a.isNew ? 1 : 0));
        break;
      case "price-low":
        filtered.sort(
          (a, b) => (a.newPrice || a.price) - (b.newPrice || b.price)
        );
        break;
      case "price-high":
        filtered.sort(
          (a, b) => (b.newPrice || b.price) - (a.newPrice || a.price)
        );
        break;
      case "rating":
        filtered.sort((a, b) => b.rating - a.rating);
        break;
      case "best-selling":
        filtered.sort(
          (a, b) => (b.isBestSeller ? 1 : 0) - (a.isBestSeller ? 1 : 0)
        );
        break;
      default:
        // Default sorting (by ID or any other default)
        break;
    }

    setFilteredProducts(filtered);
    setCurrentPage(1); // Reset to first page when filters change
  }, [selectedCategory, sortBy, priceRange, searchInput, products]);

  // Update URL when category changes
  useEffect(() => {
    const params = new URLSearchParams();
    if (selectedCategory !== "all") {
      params.set("category", selectedCategory);
    }
    if (searchInput) {
      params.set("q", searchInput);
    }

    const queryString = params.toString();
    navigate(`/products${queryString ? `?${queryString}` : ""}`, {
      replace: true,
    });
  }, [selectedCategory, searchInput, navigate]);

  // Handle search
  const handleSearch = (e) => {
    e.preventDefault();
    if (searchInput.trim()) {
      setSelectedCategory("all"); // Show all products when searching
    }
  };

  // Handle category change
  const handleCategoryChange = (categoryId) => {
    setSelectedCategory(categoryId);
    setSearchInput(""); // Clear search when changing category
  };

  // Handle sort change
  const handleSortChange = (e) => {
    setSortBy(e.target.value);
  };

  // Handle price range change
  const handlePriceChange = (e) => {
    const value = parseInt(e.target.value);
    setPriceRange([0, value]);
  };

  // Handle page change
  const handlePageChange = (page) => {
    if (page >= 1 && page <= totalPages) {
      setCurrentPage(page);
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  // Clear all filters
  const clearFilters = () => {
    setSelectedCategory("all");
    setSortBy("default");
    setPriceRange([0, 1000]);
    setSearchInput("");
    setShowFilters(false);
  };

  // Get category label
  const getCategoryLabel = (categoryId) => {
    const category = categories.find((cat) => cat.id === categoryId);
    return category ? category.label : "جميع المنتجات";
  };

  return (
    <div className="products-page" dir="rtl">
      {/* Hero Section */}
      <div className="products-hero">
        <div className="container">
          <div className="hero-content">
            <h1 className="hero-title">مجموعتنا الفاخرة</h1>
            <p className="hero-subtitle">
              اكتشف أحدث تشكيلات العبايات والإكسسوارات من بوابة أوبرا
            </p>

            {/* Breadcrumb */}
            <div className="breadcrumb">
              <span className="breadcrumb-item" onClick={() => navigate("/")}>
                الرئيسية
              </span>
              <ChevronLeft size={16} />
              <span className="breadcrumb-item active">المنتجات</span>
              {selectedCategory !== "all" && (
                <>
                  <ChevronLeft size={16} />
                  <span className="breadcrumb-item active">
                    {getCategoryLabel(selectedCategory)}
                  </span>
                </>
              )}
            </div>
          </div>
        </div>
      </div>

      <div className="container">
        <div className="products-content">
          {/* Mobile Filters Toggle */}
          <div className="mobile-filters-toggle">
            <button
              className="filter-toggle-btn"
              onClick={() => setShowFilters(!showFilters)}
            >
              <Filter size={20} />
              <span>الفلاتر</span>
              {selectedCategory !== "all" && (
                <span className="filter-badge">1</span>
              )}
            </button>

            <div className="sort-select-mobile">
              <select value={sortBy} onChange={handleSortChange}>
                {sortOptions.map((option) => (
                  <option key={option.id} value={option.id}>
                    {option.label}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div className="products-grid-wrapper">
            {/* Sidebar Filters */}
            <aside className={`filters-sidebar ${showFilters ? "open" : ""}`}>
              <div className="sidebar-header">
                <h3 className="sidebar-title">الفلاتر</h3>
                <button
                  className="close-sidebar"
                  onClick={() => setShowFilters(false)}
                >
                  <X size={20} />
                </button>
              </div>

              {/* Categories */}
              <div className="filter-section">
                <h4 className="filter-title">
                  <span>الفئات</span>
                  <span className="filter-count">
                    {filteredProducts.length} منتج
                  </span>
                </h4>
                <div className="category-list">
                  {categories.map((category) => (
                    <button
                      key={category.id}
                      className={`category-btn ${
                        selectedCategory === category.id ? "active" : ""
                      }`}
                      onClick={() => handleCategoryChange(category.id)}
                    >
                      <span className="category-icon">{category.icon}</span>
                      <span className="category-label">{category.label}</span>
                      <span className="category-count">{category.count}</span>
                    </button>
                  ))}
                </div>
              </div>

              {/* Price Range */}
              <div className="filter-section">
                <h4 className="filter-title">نطاق السعر</h4>
                <div className="price-filter">
                  <input
                    type="range"
                    min="0"
                    max="1000"
                    step="50"
                    value={priceRange[1]}
                    onChange={handlePriceChange}
                    className="price-slider"
                  />
                  <div className="price-range-display">
                    <span>0 ر.س</span>
                    <span>{priceRange[1]} ر.س</span>
                  </div>
                </div>
              </div>

              {/* Special Filters */}
              <div className="filter-section">
                <h4 className="filter-title">مميزات خاصة</h4>
                <div className="special-filters">
                  <button
                    className={`special-filter-btn ${
                      selectedCategory === "new-arrivals" ? "active" : ""
                    }`}
                    onClick={() => navigate("/new-arrivals")}
                  >
                    <Clock size={16} />
                    <span>وصل حديثاً</span>
                  </button>
                  <button
                    className={`special-filter-btn ${
                      selectedCategory === "best-sellers" ? "active" : ""
                    }`}
                    onClick={() => navigate("/best-sellers")}
                  >
                    <TrendingUp size={16} />
                    <span>الأكثر مبيعاً</span>
                  </button>
                  <button
                    className={`special-filter-btn ${
                      selectedCategory === "offers" ? "active" : ""
                    }`}
                    onClick={() => navigate("/offers")}
                  >
                    <Tag size={16} />
                    <span>العروض</span>
                  </button>
                </div>
              </div>

              {/* Clear Filters */}
              <button className="clear-filters-btn" onClick={clearFilters}>
                مسح جميع الفلاتر
              </button>
            </aside>

            {/* Main Content */}
            <main className="products-main">
              {/* Header with search and sort */}
              <div className="products-header">
                <div className="search-box">
                  <form onSubmit={handleSearch} className="search-form">
                    <input
                      type="text"
                      placeholder="ابحث عن منتج..."
                      value={searchInput}
                      onChange={(e) => setSearchInput(e.target.value)}
                      className="search-input"
                    />
                    <button type="submit" className="search-btn">
                      🔍
                    </button>
                  </form>
                </div>

                <div className="sort-controls">
                  <div className="sort-select">
                    <label htmlFor="sort">ترتيب حسب:</label>
                    <select
                      id="sort"
                      value={sortBy}
                      onChange={handleSortChange}
                    >
                      {sortOptions.map((option) => (
                        <option key={option.id} value={option.id}>
                          {option.label}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div className="results-count">
                    عرض {startIndex + 1}-
                    {Math.min(endIndex, filteredProducts.length)} من{" "}
                    {filteredProducts.length} منتج
                  </div>
                </div>
              </div>

              {/* Products Grid */}
              {currentProducts.length > 0 ? (
                <>
                  <div className="products-grid">
                    {currentProducts.map((product) => (
                      <ProductCard key={product.id} product={product} />
                    ))}
                  </div>

                  {/* Pagination */}
                  {totalPages > 1 && (
                    <div className="pagination">
                      <button
                        className="pagination-btn"
                        onClick={() => handlePageChange(currentPage - 1)}
                        disabled={currentPage === 1}
                      >
                        <ChevronRight size={20} />
                        السابق
                      </button>

                      <div className="page-numbers">
                        {Array.from(
                          { length: totalPages },
                          (_, i) => i + 1
                        ).map((page) => (
                          <button
                            key={page}
                            className={`page-number ${
                              currentPage === page ? "active" : ""
                            }`}
                            onClick={() => handlePageChange(page)}
                          >
                            {page}
                          </button>
                        ))}
                      </div>

                      <button
                        className="pagination-btn"
                        onClick={() => handlePageChange(currentPage + 1)}
                        disabled={currentPage === totalPages}
                      >
                        التالي
                        <ChevronLeft size={20} />
                      </button>
                    </div>
                  )}
                </>
              ) : (
                <div className="no-products">
                  <div className="no-products-icon">📦</div>
                  <h3>لا توجد منتجات</h3>
                  <p>لم نعثر على منتجات تطابق معايير البحث الخاصة بك</p>
                  <button className="clear-search-btn" onClick={clearFilters}>
                    عرض جميع المنتجات
                  </button>
                </div>
              )}

              {/* Category Description */}
              <div className="category-description">
                <h2>{getCategoryLabel(selectedCategory)} من بوابة أوبرا</h2>
                <p>
                  {selectedCategory === "abayas" &&
                    "اكتشف تشكيلتنا الفاخرة من العبايات المصممة بأناقة وجودة عالية. كل عباية تجمع بين الأصالة والحداثة لتناسب جميع الأذواق والمناسبات."}
                  {selectedCategory === "shoes" &&
                    "مجموعة الأحذية الفاخرة المصممة بروية لترافقك في جميع مناسباتك. نوفر أحذية مريحة وأنيقة بأعلى جودة."}
                  {selectedCategory === "accessories" &&
                    "أكمل إطلالتك مع تشكيلة الإكسسوارات الفاخرة. من حقائب اليد إلى المجوهرات، كل قطعة مصممة لتضيف لمسة من الأناقة."}
                  {selectedCategory === "all" &&
                    "استكشف مجموعتنا الكاملة من المنتجات الفاخرة. من العبايات إلى الأحذية والإكسسوارات، كل قطعة مصممة بعناية لتناسب ذوقك الرفيع."}
                </p>
              </div>
            </main>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductsPage;
