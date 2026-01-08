import React, { useState, useContext } from "react";
import { useParams, useLocation, useNavigate } from "react-router-dom";
import {
  ShoppingBag,
  Star,
  ChevronRight,
  ChevronLeft,
  Share2,
  Heart,
  Minus,
  Plus,
} from "lucide-react";
import { CartContext } from "../CartContext/CartContext";
import "./ProductDetailsPage.scss";
import PriceIcon from "../../assets/Images/price tage.svg";

// Mock product database - In real app, fetch from API
const productDatabase = {
  1: {
    id: 1,
    name: "عباية سوداء بتطريز ذهبي",
    category: "abayas",
    price: 450,
    discountPrice: 349,
    rating: 4.8,
    reviews: 128,
    images: [
      "https://images.unsplash.com/photo-1567401893414-76b7b1e5a7a5?w=800&h=1000&fit=crop",
      "https://images.unsplash.com/photo-1515372039744-b8f02a3ae446?w=800&h=1000&fit=crop",
      "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=800&h=1000&fit=crop",
      "https://images.unsplash.com/photo-1585487000160-6eb9ce6b5a74?w=800&h=1000&fit=crop",
    ],
    colors: [
      { name: "أسود", code: "#000000", inStock: true },
      { name: "أبيض", code: "#FFFFFF", inStock: true },
      { name: "بيج", code: "#F5F5DC", inStock: false },
    ],
    sizes: ["S", "M", "L", "XL", "XXL"],
    description: `عباية سوداء فاخرة من بوابة أوبرا، مصنوعة من أجود أنواع القماش المطاط الذي يتميز بالنعومة والمرونة. تحتوي على تطريز ذهبي أنيق على الأكمام والأطراف، مما يضفي لمسة من الفخامة والأناقة.`,
    features: [
      "قماش عالي الجودة ومريح للارتداء",
      "تطريز ذهبي يدوي على الأكمام والأطراف",
      "تصميم عصري يناسب جميع المناسبات",
      "يمكن ارتداؤها بأكثر من طريقة",
      "مناسبة للاستخدام في جميع الفصول",
    ],
    careInstructions: [
      "غسيل يدوي بالماء البارد",
      "عدم استخدام المبيضات",
      "كيّ على درجة حرارة منخفضة",
      "تنشيف في الظل بعيداً عن أشعة الشمس المباشرة",
    ],
    isNew: true,
    stock: 15,
    brand: "بوابة أوبرا",
    sku: "OPA-001-BLK",
    isBestSeller: true,
  },
  2: {
    id: 2,
    name: "عباية بيضاء كلاسيكية",
    category: "abayas",
    price: 299,
    discountPrice: null,
    rating: 4.5,
    reviews: 89,
    images: [
      "https://images.unsplash.com/photo-1490481651871-ab68de25d43d?w=800&h=1000&fit=crop",
    ],
    colors: [{ name: "أبيض", code: "#FFFFFF", inStock: true }],
    sizes: ["S", "M", "L"],
    description: `عباية بيضاء كلاسيكية أنيقة ومناسبة لجميع المناسبات.`,
    features: ["قماش قطن ناعم", "تصميم مريح وسهل الارتداء", "مناسبة للصيف"],
    careInstructions: ["غسيل يدوي", "عدم استخدام المبيضات"],
    isNew: false,
    stock: 10,
    brand: "بوابة أوبرا",
    sku: "OPA-002-WHT",
    isBestSeller: false,
  },
  3: {
    id: 3,
    name: "عباية كحلية مطرزة",
    category: "abayas",
    price: 520,
    discountPrice: 399,
    rating: 4.9,
    reviews: 156,
    images: [
      "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=800&h=1000&fit=crop",
    ],
    colors: [
      { name: "كحلي", code: "#2c3e50", inStock: true },
      { name: "أسود", code: "#000000", inStock: true },
    ],
    sizes: ["M", "L", "XL"],
    description: `عباية كحلية بتطريز فضي أنيق على الحواف، مصممة بعناية لتناسب جميع المناسبات الرسمية.`,
    features: [
      "قماش حريري ناعم",
      "تطريز فضي يدوي",
      "تصميم عصري وفاخر",
      "مناسبة للمناسبات الخاصة",
    ],
    isNew: true,
    stock: 8,
    brand: "بوابة أوبرا",
    sku: "OPA-003-NAV",
    isBestSeller: true,
  },
  4: {
    id: 4,
    name: "عباية رمادية أنيقة",
    category: "abayas",
    price: 329,
    discountPrice: null,
    rating: 4.3,
    reviews: 67,
    images: [
      "https://images.unsplash.com/photo-1585487000160-6eb9ce6b5a74?w=800&h=1000&fit=crop",
    ],
    colors: [{ name: "رمادي", code: "#808080", inStock: true }],
    sizes: ["S", "M", "L", "XL"],
    description: `عباية رمادية بأكمام واسعة وتصميم عصري، مثالية للارتداء اليومي.`,
    features: [
      "قماش قطني مريح",
      "أكمام واسعة وعصرية",
      "تصميم بسيط وأنيق",
      "سهلة العناية والغسيل",
    ],
    isNew: false,
    stock: 20,
    brand: "بوابة أوبرا",
    sku: "OPA-004-GRY",
    isBestSeller: false,
  },
  5: {
    id: 5,
    name: "حذاء نسائي مخملي أسود",
    category: "shoes",
    price: 199,
    discountPrice: null,
    rating: 4.6,
    reviews: 45,
    images: [
      "https://images.unsplash.com/photo-1543163521-1bf539c55dd2?w=800&h=1000&fit=crop",
    ],
    colors: [
      { name: "أسود", code: "#000000", inStock: true },
      { name: "بني", code: "#8B4513", inStock: true },
    ],
    sizes: ["36", "37", "38", "39", "40"],
    description: `حذاء نسائي مخملي أسود مع كعب متوسط، مثالي للاستخدام اليومي والمناسبات.`,
    features: [
      "مخمل عالي الجودة",
      "كعب متوسط مريح",
      "نعل داخلي ناعم",
      "مناسب للاستخدام الطويل",
    ],
    isNew: true,
    stock: 25,
    brand: "بوابة أوبرا",
    sku: "SHO-001-BLK",
    isBestSeller: false,
  },
  6: {
    id: 6,
    name: "حقيبة يد جلدية",
    category: "accessories",
    price: 350,
    discountPrice: 279,
    rating: 4.7,
    reviews: 92,
    images: [
      "https://images.unsplash.com/photo-1584917865442-de89df76afd3?w=800&h=1000&fit=crop",
    ],
    colors: [
      { name: "بيج", code: "#F5F5DC", inStock: true },
      { name: "أسود", code: "#000000", inStock: true },
    ],
    sizes: ["واحد"],
    description: `حقيبة يد جلدية باللون البيج مع سلسلة ذهبية، أنيقة وعملية.`,
    features: [
      "جلد طبيعي عالي الجودة",
      "سلسلة ذهبية قابلة للفصل",
      "جيب داخلي للساعة",
      "تصميم عصري وعملي",
    ],
    isNew: true,
    stock: 12,
    brand: "بوابة أوبرا",
    sku: "ACC-001-BG",
    isBestSeller: true,
  },
};

const ProductDetailsPage = () => {
  const { productId } = useParams();
  const location = useLocation();
  const navigate = useNavigate();
  const { addToCart, cartItems } = useContext(CartContext);

  // Try to get product from navigation state first, then from database
  const product = location.state?.product || productDatabase[productId];

  const [selectedImage, setSelectedImage] = useState(0);
  const [selectedColor, setSelectedColor] = useState(0);
  const [selectedSize, setSelectedSize] = useState("");
  const [quantity, setQuantity] = useState(1);
  const [addedToCart, setAddedToCart] = useState(false);
  const [isWishlisted, setIsWishlisted] = useState(false);
  const [activeTab, setActiveTab] = useState("description");

  if (!product) {
    return (
      <div className="product-not-found">
        <h2>المنتج غير موجود</h2>
        <button onClick={() => navigate("/products")}>العودة للمتجر</button>
      </div>
    );
  }

  // Check if product is in cart
  const cartQuantity = cartItems[product.id]?.quantity || 0;

  const handleAddToCart = () => {
    addToCart({
      ...product,
      quantity,
      selectedColor: product.colors[selectedColor],
      selectedSize,
    });
    setAddedToCart(true);
    setTimeout(() => setAddedToCart(false), 3000);
  };

  const handleBuyNow = () => {
    handleAddToCart();
    navigate("/cart");
  };

  const incrementQuantity = () => {
    if (quantity < product.stock) {
      setQuantity(quantity + 1);
    }
  };

  const decrementQuantity = () => {
    if (quantity > 1) {
      setQuantity(quantity - 1);
    }
  };

  const discountPercentage = product.discountPrice
    ? Math.round((1 - product.discountPrice / product.price) * 100)
    : 0;

  const categoryLabel =
    product.category === "abayas"
      ? "عبايات"
      : product.category === "shoes"
      ? "أحذية"
      : "إكسسوارات";

  return (
    <div className="product-details-page" dir="rtl">
      <div className="container">
        {/* Breadcrumb */}
        <div className="breadcrumb">
          <button onClick={() => navigate("/")}>الرئيسية</button>
          <ChevronLeft size={16} />
          <button onClick={() => navigate("/products")}>المنتجات</button>
          <ChevronLeft size={16} />
          <button
            onClick={() => navigate(`/products?category=${product.category}`)}
          >
            {categoryLabel}
          </button>
          <ChevronLeft size={16} />
          <span>{product.name}</span>
        </div>

        <div className="product-details-container">
          {/* Product Images */}
          <div className="product-images-section">
            <div className="main-image">
              <img
                src={product.images[selectedImage]}
                alt={product.name}
                loading="lazy"
              />
              {discountPercentage > 0 && (
                <span className="discount-badge">
                  {discountPercentage}% خصم
                </span>
              )}
              {product.isNew && <span className="new-badge">جديد</span>}
              {product.isBestSeller && (
                <span className="best-seller-badge">الأكثر مبيعاً</span>
              )}
            </div>

            <div className="image-thumbnails">
              {product.images.map((img, index) => (
                <button
                  key={index}
                  className={`thumbnail ${
                    selectedImage === index ? "active" : ""
                  }`}
                  onClick={() => setSelectedImage(index)}
                >
                  <img src={img} alt={`${product.name} ${index + 1}`} />
                </button>
              ))}
            </div>
          </div>

          {/* Product Info */}
          <div className="product-info-section">
            <div className="product-header">
              <h1>{product.name}</h1>
              <div className="product-actions">
                <button
                  className={`wishlist-btn ${isWishlisted ? "active" : ""}`}
                  onClick={() => setIsWishlisted(!isWishlisted)}
                >
                  <Heart size={24} />
                </button>
                <button className="share-btn">
                  <Share2 size={24} />
                </button>
              </div>
            </div>

            <div className="product-meta">
              <span className="category">{categoryLabel}</span>
              <span className="brand">العلامة التجارية: {product.brand}</span>
              <span className="sku">رقم المنتج: {product.sku}</span>
            </div>

            <div className="product-rating">
              <div className="stars">
                {[...Array(5)].map((_, i) => (
                  <span
                    key={i}
                    className={`star ${
                      i < Math.floor(product.rating) ? "filled" : ""
                    }`}
                  >
                    ★
                  </span>
                ))}
              </div>
              <span className="rating-value">{product.rating}</span>
              <span className="reviews">({product.reviews} تقييم)</span>
              <span
                className={`stock-status ${
                  product.stock > 0 ? "in-stock" : "out-of-stock"
                }`}
              >
                {product.stock > 0
                  ? `متوفر (${product.stock} قطعة)`
                  : "نفذ من المخزون"}
              </span>
            </div>

            <div className="product-price-section">
              {product.discountPrice ? (
                <div className="discount-price">
                  <span className="current-price">
                    {product.discountPrice.toFixed(2)}
                    <img src={PriceIcon} alt="ريال" className="currency-icon" />
                  </span>
                  <span className="original-price">
                    {product.price.toFixed(2)}
                    <img src={PriceIcon} alt="ريال" className="currency-icon" />
                  </span>
                  <span className="save-amount">
                    وفر {(product.price - product.discountPrice).toFixed(2)}{" "}
                    ريال
                  </span>
                </div>
              ) : (
                <div className="regular-price">
                  <span className="current-price">
                    {product.price.toFixed(2)}
                    <img src={PriceIcon} alt="ريال" className="currency-icon" />
                  </span>
                </div>
              )}
            </div>

            {/* Color Selection */}
            {product.colors && product.colors.length > 0 && (
              <div className="color-selection">
                <h3>اختر اللون:</h3>
                <div className="color-options">
                  {product.colors.map((color, index) => (
                    <button
                      key={index}
                      className={`color-option ${
                        selectedColor === index ? "selected" : ""
                      } ${!color.inStock ? "out-of-stock" : ""}`}
                      onClick={() => color.inStock && setSelectedColor(index)}
                      disabled={!color.inStock}
                    >
                      <span
                        className="color-circle"
                        style={{ backgroundColor: color.code }}
                      />
                      <span className="color-name">{color.name}</span>
                      {!color.inStock && (
                        <span className="stock-label">نفذ</span>
                      )}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Size Selection */}
            {product.sizes && product.sizes.length > 0 && (
              <div className="size-selection">
                <h3>اختر المقاس:</h3>
                <div className="size-options">
                  {product.sizes.map((size) => (
                    <button
                      key={size}
                      className={`size-option ${
                        selectedSize === size ? "selected" : ""
                      }`}
                      onClick={() => setSelectedSize(size)}
                    >
                      {size}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Quantity */}
            <div className="quantity-selection">
              <h3>الكمية:</h3>
              <div className="quantity-control">
                <button
                  className="quantity-btn"
                  onClick={decrementQuantity}
                  disabled={quantity <= 1}
                >
                  <Minus size={16} />
                </button>
                <span className="quantity-value">{quantity}</span>
                <button
                  className="quantity-btn"
                  onClick={incrementQuantity}
                  disabled={quantity >= product.stock}
                >
                  <Plus size={16} />
                </button>
                {product.stock <= 10 && product.stock > 0 && (
                  <span className="available-stock">
                    متبقي {product.stock} فقط
                  </span>
                )}
              </div>
            </div>

            {/* Add to Cart / Buy Now */}
            <div className="action-buttons">
              <button
                className={`add-to-cart-btn ${addedToCart ? "added" : ""}`}
                onClick={handleAddToCart}
                disabled={
                  product.stock === 0 || (product.sizes && !selectedSize)
                }
              >
                {addedToCart ? (
                  <>
                    <span>✓</span>
                    تم الإضافة إلى السلة
                  </>
                ) : (
                  <>
                    <ShoppingBag size={20} />
                    {cartQuantity > 0
                      ? `أضف إلى السلة (${cartQuantity} في السلة)`
                      : "أضف إلى السلة"}
                  </>
                )}
              </button>

              <button
                className="buy-now-btn"
                onClick={handleBuyNow}
                disabled={
                  product.stock === 0 || (product.sizes && !selectedSize)
                }
              >
                شراء الآن
              </button>
            </div>

            {addedToCart && (
              <div className="success-message">
                ✓ تم إضافة المنتج إلى سلة التسوق بنجاح
              </div>
            )}

            {product.sizes && !selectedSize && (
              <div className="error-message">
                ⚠️ الرجاء اختيار المقاس قبل الإضافة إلى السلة
              </div>
            )}
          </div>
        </div>

        {/* Product Details Tabs */}
        <div className="product-tabs">
          <div className="tabs-header">
            <button
              className={`tab ${activeTab === "description" ? "active" : ""}`}
              onClick={() => setActiveTab("description")}
            >
              الوصف
            </button>
            <button
              className={`tab ${activeTab === "features" ? "active" : ""}`}
              onClick={() => setActiveTab("features")}
            >
              المميزات
            </button>
            <button
              className={`tab ${activeTab === "reviews" ? "active" : ""}`}
              onClick={() => setActiveTab("reviews")}
            >
              التقييمات ({product.reviews})
            </button>
            <button
              className={`tab ${activeTab === "care" ? "active" : ""}`}
              onClick={() => setActiveTab("care")}
            >
              نصائح العناية
            </button>
          </div>

          <div className="tabs-content">
            {activeTab === "description" && (
              <div className="tab-content">
                <h3>وصف المنتج</h3>
                <p>{product.description}</p>
              </div>
            )}

            {activeTab === "features" && product.features && (
              <div className="tab-content">
                <h3>مميزات المنتج</h3>
                <ul className="features-list">
                  {product.features.map((feature, index) => (
                    <li key={index}>{feature}</li>
                  ))}
                </ul>
              </div>
            )}

            {activeTab === "reviews" && (
              <div className="tab-content">
                <h3>تقييمات العملاء</h3>
                <div className="rating-summary">
                  <div className="overall-rating">
                    <span className="rating-number">{product.rating}</span>
                    <div className="rating-stars">
                      {[...Array(5)].map((_, i) => (
                        <span
                          key={i}
                          className={`star ${
                            i < Math.floor(product.rating) ? "filled" : ""
                          }`}
                        >
                          ★
                        </span>
                      ))}
                    </div>
                    <span className="reviews-count">
                      {product.reviews} تقييم
                    </span>
                  </div>
                </div>
              </div>
            )}

            {activeTab === "care" && product.careInstructions && (
              <div className="tab-content">
                <h3>نصائح العناية</h3>
                <ul className="care-list">
                  {product.careInstructions.map((instruction, index) => (
                    <li key={index}>{instruction}</li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        </div>

        {/* Related Products (Optional) */}
        <div className="related-products">
          <h2>منتجات ذات صلة</h2>
          <div className="related-products-grid">
            {/* You can fetch related products from the same category */}
            {Object.values(productDatabase)
              .filter(
                (p) => p.category === product.category && p.id !== product.id
              )
              .slice(0, 4)
              .map((relatedProduct) => (
                <div
                  key={relatedProduct.id}
                  className="related-product-card"
                  onClick={() => navigate(`/product/${relatedProduct.id}`)}
                >
                  <img
                    src={relatedProduct.images[0]}
                    alt={relatedProduct.name}
                  />
                  <h4>{relatedProduct.name}</h4>
                  <div className="related-price">
                    {relatedProduct.discountPrice ? (
                      <>
                        <span className="discounted">
                          {relatedProduct.discountPrice.toFixed(2)} ر.س
                        </span>
                        <span className="original">
                          {relatedProduct.price.toFixed(2)} ر.س
                        </span>
                      </>
                    ) : (
                      <span>{relatedProduct.price.toFixed(2)} ر.س</span>
                    )}
                  </div>
                </div>
              ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductDetailsPage;
