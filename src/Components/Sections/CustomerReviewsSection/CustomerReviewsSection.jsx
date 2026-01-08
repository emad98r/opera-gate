import React, { useState } from "react";
import "./CustomerReviewsSection.scss";

export default function InteractiveCustomerReviews() {
  const initialReviews = [
    {
      id: 1,
      name: "سارة أحمد",
      location: "الرياض",
      rating: 5,
      avatar: "👩‍🦰",
      review:
        "العباية جميلة جداً وتناسب جميع المناسبات. الخامة ممتازة والتفصيلات رائعة. أنصح الجميع بتجربتها.",
      date: "منذ أسبوعين",
      verified: true,
    },
    {
      id: 2,
      name: "فاطمة خالد",
      location: "جدة",
      rating: 4,
      avatar: "👩",
      review:
        "التصميم أنيق واللون جميل. لكن المقاسات كانت أكبر قليلاً مما توقعت. بشكل عام جيدة.",
      date: "منذ شهر",
      verified: true,
    },
    {
      id: 3,
      name: "نورة محمد",
      location: "الدمام",
      rating: 5,
      avatar: "👸",
      review:
        "أفضل ما اشتريته هذا الموسم! الجودة عالية والسعر مناسب جداً. شكراً لكم على هذا المنتج الرائع.",
      date: "منذ 3 أيام",
      verified: true,
    },
    {
      id: 4,
      name: "أميرة سعود",
      location: "مكة",
      rating: 5,
      avatar: "👩‍💼",
      review:
        "التطريز جميل جداً والتفاصيل دقيقة. لفتت الأنظار في الحفل. شكراً لمجهودكم.",
      date: "منذ أسبوع",
      verified: true,
    },
    {
      id: 5,
      name: "لينا علي",
      location: "الطائف",
      rating: 3,
      avatar: "👱‍♀️",
      review: "جيدة لكنها تحتاج إلى كوي بعد كل غسلة. اللون ثابت والخامة قوية.",
      date: "منذ 5 أيام",
      verified: false,
    },
    {
      id: 6,
      name: "هديل عبدالله",
      location: "أبها",
      rating: 5,
      avatar: "👩‍🎓",
      review:
        "بصراحة تفوقت على توقعاتي. القصّة ممتازة وتناسب جميع الأجسام. شكراً لكم.",
      date: "منذ يومين",
      verified: true,
    },
    {
      id: 7,
      name: "ريم سلطان",
      location: "حائل",
      rating: 4,
      avatar: "👩‍⚖️",
      review:
        "المنتج جيد والخدمة ممتازة. التوصيل كان سريعاً والمنتج مطابق للصورة تماماً.",
      date: "منذ أسبوع",
      verified: true,
    },
    {
      id: 8,
      name: "منى ناصر",
      location: "تبوك",
      rating: 5,
      avatar: "👰",
      review:
        "عباية فاخرة بحق. الخامة مميزة والتفاصيل مذهلة. أنصح كل عروس بها.",
      date: "منذ شهر",
      verified: true,
    },
  ];

  const [reviews, setReviews] = useState(initialReviews);
  const [showAllReviews, setShowAllReviews] = useState(false);
  const [showReviewForm, setShowReviewForm] = useState(false);
  const [newReview, setNewReview] = useState({
    name: "",
    location: "",
    rating: 0,
    review: "",
    avatar: ["👩‍🦰", "👩", "👸", "👩‍💼", "👱‍♀️", "👩‍🎓", "👩‍⚖️", "👰", "👨", "👨‍💼"][
      Math.floor(Math.random() * 10)
    ],
  });
  const [hoverRating, setHoverRating] = useState(0);

  // Calculate which reviews to show
  const displayedReviews = showAllReviews ? reviews : reviews.slice(0, 3);

  const handleRatingClick = (rating) => {
    setNewReview({ ...newReview, rating });
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setNewReview({ ...newReview, [name]: value });
  };

  const handleSubmitReview = (e) => {
    e.preventDefault();

    if (!newReview.name || !newReview.review || newReview.rating === 0) {
      alert("الرجاء ملء جميع الحقول المطلوبة وتحديد التقييم");
      return;
    }

    const reviewToAdd = {
      id: reviews.length + 1,
      name: newReview.name,
      location: newReview.location || "غير محدد",
      rating: newReview.rating,
      avatar: newReview.avatar,
      review: newReview.review,
      date: "الآن",
      verified: false,
    };

    // Add new review to the beginning
    setReviews([reviewToAdd, ...reviews]);

    // Reset form
    setNewReview({
      name: "",
      location: "",
      rating: 0,
      review: "",
      avatar: ["👩‍🦰", "👩", "👸", "👩‍💼", "👱‍♀️", "👩‍🎓", "👩‍⚖️", "👰", "👨", "👨‍💼"][
        Math.floor(Math.random() * 10)
      ],
    });

    setShowReviewForm(false);

    // Auto scroll to show new review
    setTimeout(() => {
      const firstReview = document.querySelector(".review-card");
      if (firstReview) {
        firstReview.scrollIntoView({ behavior: "smooth", block: "center" });
      }
    }, 100);
  };

  const handleHelpfulClick = (reviewId, isHelpful) => {
    // In a real app, you would send this to your backend
    console.log(
      `Review ${reviewId} marked as ${isHelpful ? "helpful" : "not helpful"}`
    );
  };

  const overallStats = {
    averageRating:
      reviews.reduce((acc, review) => acc + review.rating, 0) / reviews.length,
    totalReviews: reviews.length,
    fiveStarPercentage: Math.round(
      (reviews.filter((r) => r.rating === 5).length / reviews.length) * 100
    ),
    recommendationRate: Math.round(
      (reviews.filter((r) => r.rating >= 4).length / reviews.length) * 100
    ),
  };

  return (
    <section className="customer-reviews-section" dir="rtl">
      <div className="section-header">
        <h2 className="section-title">آراء العملاء</h2>
        <p className="section-subtitle">ما يقوله عملاؤنا عن منتجاتنا</p>

        <div className="overall-stats">
          <div className="stat-card">
            <div className="stat-value">
              {overallStats.averageRating.toFixed(1)}
            </div>
            <div className="stat-label">متوسط التقييم</div>
            <div className="stars">
              {[...Array(5)].map((_, i) => (
                <span
                  key={i}
                  className={`star ${
                    i < Math.floor(overallStats.averageRating) ? "filled" : ""
                  }`}
                >
                  ★
                </span>
              ))}
            </div>
          </div>

          <div className="stat-card">
            <div className="stat-value">+{overallStats.totalReviews}</div>
            <div className="stat-label">تقييم من عملاء</div>
            <div className="stat-subtext">راضون عن تجربتهم</div>
          </div>

          <div className="stat-card">
            <div className="stat-value">{overallStats.fiveStarPercentage}%</div>
            <div className="stat-label">5 نجوم</div>
            <div className="stat-subtext">من التقييمات</div>
          </div>

          <div className="stat-card">
            <div className="stat-value">{overallStats.recommendationRate}%</div>
            <div className="stat-label">معدل التوصية</div>
            <div className="stat-subtext">سيوصون بمنتجاتنا</div>
          </div>
        </div>
      </div>

      {/* Review Form */}
      {showReviewForm && (
        <div className="review-form-container">
          <div className="review-form">
            <div className="form-header">
              <h3>اكتب رأيك</h3>
              <button
                className="close-form-btn"
                onClick={() => setShowReviewForm(false)}
              >
                ✕
              </button>
            </div>

            <form onSubmit={handleSubmitReview}>
              <div className="form-group">
                <label htmlFor="name">الاسم *</label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  value={newReview.name}
                  onChange={handleInputChange}
                  placeholder="اكتب اسمك هنا"
                  required
                />
              </div>

              <div className="form-group">
                <label htmlFor="location">المدينة (اختياري)</label>
                <input
                  type="text"
                  id="location"
                  name="location"
                  value={newReview.location}
                  onChange={handleInputChange}
                  placeholder="المدينة التي تقيم فيها"
                />
              </div>

              <div className="form-group">
                <label>تقييمك *</label>
                <div className="rating-input">
                  {[1, 2, 3, 4, 5].map((star) => (
                    <button
                      key={star}
                      type="button"
                      className={`star-btn ${
                        star <= (hoverRating || newReview.rating)
                          ? "filled"
                          : ""
                      }`}
                      onClick={() => handleRatingClick(star)}
                      onMouseEnter={() => setHoverRating(star)}
                      onMouseLeave={() => setHoverRating(0)}
                    >
                      ★
                    </button>
                  ))}
                  <span className="rating-text">
                    {newReview.rating > 0
                      ? `${newReview.rating} نجوم`
                      : "انقر لتقييم"}
                  </span>
                </div>
              </div>

              <div className="form-group">
                <label htmlFor="review">تعليقك *</label>
                <textarea
                  id="review"
                  name="review"
                  value={newReview.review}
                  onChange={handleInputChange}
                  placeholder="شاركنا بتجربتك مع المنتج..."
                  rows="4"
                  required
                />
              </div>

              <div className="form-actions">
                <button
                  type="button"
                  className="cancel-btn"
                  onClick={() => setShowReviewForm(false)}
                >
                  إلغاء
                </button>
                <button type="submit" className="submit-btn">
                  نشر التقييم
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Reviews Grid */}
      <div className="reviews-grid">
        {displayedReviews.map((review) => (
          <div className="review-card" key={review.id}>
            {review.date === "الآن" && <div className="new-badge">جديد!</div>}

            <div className="review-header">
              <div className="customer-info">
                <div className="avatar">{review.avatar}</div>
                <div className="customer-details">
                  <h3 className="customer-name">{review.name}</h3>
                  <div className="customer-location">
                    <span className="location-icon">📍</span>
                    {review.location}
                  </div>
                </div>
              </div>

              <div className="review-meta">
                <div className="rating">
                  {[...Array(5)].map((_, i) => (
                    <span
                      key={i}
                      className={`star ${i < review.rating ? "filled" : ""}`}
                    >
                      ★
                    </span>
                  ))}
                </div>
                <div className="review-date">{review.date}</div>
              </div>
            </div>

            <div className="review-body">
              <p className="review-text">{review.review}</p>
            </div>

            <div className="review-footer">
              <div className="review-helpful">
                <span className="helpful-text">
                  هل كانت هذه المراجعة مفيدة؟
                </span>
                <div className="helpful-buttons">
                  <button
                    className="helpful-btn yes"
                    onClick={() => handleHelpfulClick(review.id, true)}
                  >
                    👍 نعم
                  </button>
                  <button
                    className="helpful-btn no"
                    onClick={() => handleHelpfulClick(review.id, false)}
                  >
                    👎 لا
                  </button>
                </div>
              </div>

              {review.verified && (
                <div className="verified-badge">
                  <span className="verified-icon">✓</span>
                  <span className="verified-text">تم الشراء</span>
                </div>
              )}
            </div>
          </div>
        ))}
      </div>

      {/* Show All/Show Less Button */}
      {reviews.length > 3 && (
        <div className="toggle-reviews-btn-container">
          <button
            className="toggle-reviews-btn"
            onClick={() => setShowAllReviews(!showAllReviews)}
          >
            {showAllReviews
              ? "عرض أقل"
              : `عرض جميع التقييمات (${reviews.length})`}
            <span className="btn-icon">{showAllReviews ? "↑" : "↓"}</span>
          </button>
        </div>
      )}

      {/* Action Buttons */}
      <div className="section-footer">
        <button
          className="write-review-btn"
          onClick={() => setShowReviewForm(!showReviewForm)}
        >
          <span className="btn-icon">✍️</span>
          {showReviewForm ? "إلغاء" : "اكتب رأيك"}
        </button>
      </div>
    </section>
  );
}
