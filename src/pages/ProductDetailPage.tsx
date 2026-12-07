import React, { useEffect, useMemo, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { PRODUCTS, formatVND } from '../data/products';
import { useStore } from '../context/StoreContext';
import { ReviewItem } from '../types/store';

const DEFAULT_REVIEWS: ReviewItem[] = [
  {
    id: 'rev-1',
    author: 'Minh Anh • TP.HCM',
    rating: 5,
    date: '04/12/2026',
    variant: 'Đen Bạc • Freesize',
    comment: 'Form đẹp xỉu, chất liệu dày dặn hơn mong đợi. Mix với quần jeans ống rộng cực kỳ hợp vibe Y2K!',
  },
  {
    id: 'rev-2',
    author: 'Gia Bảo • Hà Nội',
    rating: 5,
    date: '01/12/2026',
    variant: 'Xám Chì • Freesize',
    comment: 'Giao hàng nhanh, đóng gói hộp VELO chỉn chu. Áp mã GENZ20 giảm thêm 20% quá hời.',
  },
  {
    id: 'rev-3',
    author: 'Khánh Vy • Đà Nẵng',
    rating: 4,
    date: '28/11/2026',
    variant: 'Mặc định',
    comment: 'Màu bên ngoài giống hệt ảnh, đeo/mặc rất thoải mái. Sẽ ủng hộ thêm phụ kiện đợt sale tới.',
  },
];

export const ProductDetailPage: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { addToCart, showToast } = useStore();

  const product = PRODUCTS.find((p) => p.id === id) || PRODUCTS[0];

  const [selectedImgIdx, setSelectedImgIdx] = useState(0);
  const [selectedColorIdx, setSelectedColorIdx] = useState(0);
  const [selectedSizeIdx, setSelectedSizeIdx] = useState(0);
  const [quantity, setQuantity] = useState(1);
  const [openCare, setOpenCare] = useState(false);
  const [openReturn, setOpenReturn] = useState(false);

  const [reviews, setReviews] = useState<ReviewItem[]>(DEFAULT_REVIEWS);
  const [reviewAuthor, setReviewAuthor] = useState('');
  const [reviewRating, setReviewRating] = useState(5);
  const [reviewComment, setReviewComment] = useState('');

  useEffect(() => {
    setSelectedImgIdx(0);
    setSelectedColorIdx(0);
    setSelectedSizeIdx(0);
    setQuantity(1);
    window.scrollTo(0, 0);
  }, [product.id]);

  const relatedProducts = useMemo(() => {
    const sameCat = PRODUCTS.filter(
      (p) => p.id !== product.id && p.category === product.category,
    );
    const others = PRODUCTS.filter(
      (p) => p.id !== product.id && p.category !== product.category,
    );
    return [...sameCat, ...others].slice(0, 4);
  }, [product.id, product.category]);

  const activeColor = product.colors[selectedColorIdx] || product.colors[0];
  const activeSize = product.sizes[selectedSizeIdx] || product.sizes[0];
  const shortTitle = product.name.replace(/\.(Freesize|40mm|38mm)$/, '');

  const handleReviewSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!reviewAuthor.trim() || !reviewComment.trim()) {
      showToast('Vui lòng nhập tên và nội dung đánh giá!');
      return;
    }
    const newReview: ReviewItem = {
      id: `rev-${Date.now()}`,
      author: reviewAuthor.trim(),
      rating: reviewRating,
      date: new Date().toLocaleDateString('vi-VN'),
      variant: `${activeColor.name} • ${activeSize}`,
      comment: reviewComment.trim(),
    };
    setReviews((prev) => [newReview, ...prev]);
    setReviewAuthor('');
    setReviewComment('');
    setReviewRating(5);
    showToast('Cảm ơn bạn đã gửi đánh giá sản phẩm!');
  };

  return (
    <main>
      <div className="breadcrumb-bar">
        <div className="breadcrumb-left">
          <span className="breadcrumb-trail">
            <Link to="/">Trang chủ</Link> &nbsp;&gt;&nbsp;{' '}
            <Link to="/">Phụ Kiện</Link> &nbsp;&gt;&nbsp; {shortTitle}
          </span>
        </div>
      </div>

      <section className="pdp-body" data-name="ProductDetailBody">
        <div className="pdp-gallery" data-name="GalleryColumn">
          <div className="pdp-main-img">
            <img
              src={product.gallery[selectedImgIdx] || product.image}
              alt={product.name}
            />
          </div>
          <div className="pdp-thumbs">
            {product.gallery.map((imgUrl, idx) => (
              <button
                key={`${imgUrl}-${idx}`}
                type="button"
                className={`pdp-thumb ${selectedImgIdx === idx ? 'active' : ''}`}
                onClick={() => setSelectedImgIdx(idx)}
              >
                <img src={imgUrl} alt={`${product.name} ảnh ${idx + 1}`} />
              </button>
            ))}
          </div>
        </div>

        <div className="pdp-info" data-name="ProductInfoColumn">
          <div className="pdp-meta-row">
            {product.isFlashSale && <span className="flash-badge">FLASH SALE</span>}
            <span className="pdp-sku-rating">
              SKU: {product.sku} &nbsp;•&nbsp; ★★★★★ {product.rating.toFixed(1)} (
              {product.reviewCount + reviews.length - DEFAULT_REVIEWS.length} đánh giá)
            </span>
          </div>

          <h1 className="pdp-title">{product.name}</h1>

          <div className="pdp-price-row">
            <span className="pdp-price">{formatVND(product.price)}</span>
            {product.originalPrice && (
              <span className="pdp-original-price">
                {formatVND(product.originalPrice)}
              </span>
            )}
            {product.discountPercent && (
              <span className="pdp-discount-badge">-{product.discountPercent}%</span>
            )}
          </div>

          <div className="pdp-section-group">
            <p className="pdp-label">Màu sắc: {activeColor.name}</p>
            <div className="pdp-swatches">
              {product.colors.map((c, idx) => (
                <button
                  key={c.name}
                  type="button"
                  className={`pdp-swatch ${selectedColorIdx === idx ? 'active' : ''}`}
                  style={{ backgroundColor: c.hex }}
                  aria-label={`Chọn màu ${c.name}`}
                  onClick={() => setSelectedColorIdx(idx)}
                />
              ))}
            </div>
          </div>

          <div className="pdp-section-group">
            <p className="pdp-label">Kích thước:</p>
            <div className="pdp-sizes">
              {product.sizes.map((size, idx) => (
                <button
                  key={size}
                  type="button"
                  className={`size-btn ${selectedSizeIdx === idx ? 'active' : ''}`}
                  onClick={() => setSelectedSizeIdx(idx)}
                >
                  {size}
                </button>
              ))}
            </div>
          </div>

          <div className="pdp-section-group">
            <div className="qty-row">
              <span className="pdp-label">Số lượng:</span>
              <div className="qty-stepper">
                <button
                  type="button"
                  aria-label="Giảm số lượng"
                  onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                >
                  −
                </button>
                <span>{quantity}</span>
                <button
                  type="button"
                  aria-label="Tăng số lượng"
                  onClick={() => setQuantity((q) => Math.min(product.stock, q + 1))}
                >
                  +
                </button>
              </div>
              <span className="stock-text">Còn {product.stock} sản phẩm</span>
            </div>

            <div className="pdp-cta-row">
              <button
                type="button"
                className="btn-primary-black"
                onClick={() =>
                  addToCart(product, activeColor.name, activeSize, quantity)
                }
              >
                THÊM VÀO GIỎ HÀNG
              </button>
              <button
                type="button"
                className="btn-primary-blue"
                onClick={() => {
                  addToCart(product, activeColor.name, activeSize, quantity);
                  navigate('/cart');
                }}
              >
                MUA NGAY
              </button>
            </div>
          </div>

          <div className="pdp-desc-box">
            <h3>MÔ TẢ SẢN PHẨM</h3>
            <ul>
              {product.description.map((line) => (
                <li key={line}>{line}</li>
              ))}
            </ul>
          </div>

          <div className="pdp-accordion">
            <button
              type="button"
              className="pdp-accordion-btn"
              onClick={() => setOpenCare((p) => !p)}
            >
              <span>CHẤT LIỆU &amp; HƯỚNG DẪN BẢO QUẢN</span>
              <span>{openCare ? '−' : '+'}</span>
            </button>
            {openCare && (
              <div className="pdp-accordion-body">
                {product.careInstructions.map((item) => (
                  <p key={item} style={{ margin: '4px 0' }}>
                    • {item}
                  </p>
                ))}
              </div>
            )}
          </div>

          <div className="pdp-accordion">
            <button
              type="button"
              className="pdp-accordion-btn"
              onClick={() => setOpenReturn((p) => !p)}
            >
              <span>CHÍNH SÁCH ĐỔI TRẢ 30 NGÀY</span>
              <span>{openReturn ? '−' : '+'}</span>
            </button>
            {openReturn && (
              <div className="pdp-accordion-body">
                • Hỗ trợ đổi size, đổi mẫu hoặc hoàn tiền trong 30 ngày nếu sản phẩm
                còn nguyên tem mác và chưa qua sử dụng. Miễn phí thu hồi tận nơi
                với lỗi từ nhà sản xuất.
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Customer Reviews Section */}
      <section className="pdp-extra-section">
        <div className="pdp-reviews-grid">
          <div>
            <h2 className="section-heading">ĐÁNH GIÁ KHÁCH HÀNG</h2>
            <p className="reviews-summary-line">
              <strong>{product.rating.toFixed(1)}/5</strong> ★★★★★ • Dựa trên{' '}
              {product.reviewCount + reviews.length - DEFAULT_REVIEWS.length} lượt mua thực tế
            </p>

            <div className="reviews-list">
              {reviews.map((rev) => (
                <article key={rev.id} className="review-card">
                  <div className="review-card-head">
                    <strong>{rev.author}</strong>
                    <span className="review-stars">
                      {'★'.repeat(rev.rating)}
                      {'☆'.repeat(5 - rev.rating)}
                    </span>
                  </div>
                  <p className="review-meta">
                    {rev.date} • Phân loại: {rev.variant}
                  </p>
                  <p className="review-body">{rev.comment}</p>
                </article>
              ))}
            </div>
          </div>

          <form className="review-form-card" onSubmit={handleReviewSubmit}>
            <h3>VIẾT ĐÁNH GIÁ CỦA BẠN</h3>
            <div className="track-field">
              <label className="track-label" htmlFor="rev-author">
                Tên của bạn
              </label>
              <input
                id="rev-author"
                type="text"
                className="track-input"
                placeholder="VD: Tuấn Kiệt • TP.HCM"
                value={reviewAuthor}
                onChange={(e) => setReviewAuthor(e.target.value)}
              />
            </div>

            <div className="track-field">
              <span className="track-label">Chọn số sao</span>
              <div className="star-picker">
                {[1, 2, 3, 4, 5].map((star) => (
                  <button
                    key={star}
                    type="button"
                    className={`star-btn ${star <= reviewRating ? 'active' : ''}`}
                    onClick={() => setReviewRating(star)}
                  >
                    ★
                  </button>
                ))}
              </div>
            </div>

            <div className="track-field">
              <label className="track-label" htmlFor="rev-comment">
                Cảm nhận về sản phẩm
              </label>
              <textarea
                id="rev-comment"
                className="track-input"
                rows={3}
                placeholder="Chia sẻ trải nghiệm phối đồ, chất liệu..."
                value={reviewComment}
                onChange={(e) => setReviewComment(e.target.value)}
              />
            </div>

            <button type="submit" className="btn-primary-black">
              GỬI ĐÁNH GIÁ
            </button>
          </form>
        </div>
      </section>

      {/* Related Products */}
      <section className="pdp-extra-section">
        <h2 className="section-heading" style={{ marginBottom: '20px' }}>
          SẢN PHẨM LIÊN QUAN
        </h2>
        <div className="product-grid">
          {relatedProducts.map((rel) => (
            <article key={rel.id} className="product-card">
              <div className="product-media">
                <Link to={`/product/${rel.id}`}>
                  <img src={rel.image} alt={rel.name} />
                </Link>
                <button
                  type="button"
                  className={`quick-add-btn ${rel.isFlashSale ? 'has-promo' : ''}`}
                  aria-label={`Thêm nhanh ${rel.name}`}
                  onClick={() => addToCart(rel, rel.colors[0]?.name, rel.sizes[0], 1)}
                >
                  +
                </button>
                {rel.isFlashSale && rel.promoText && (
                  <div className="promo-strip">{rel.promoText}</div>
                )}
              </div>
              <div className="product-info">
                <p className="product-price">{formatVND(rel.price)}</p>
                <Link to={`/product/${rel.id}`} className="product-title">
                  {rel.name}
                </Link>
              </div>
            </article>
          ))}
        </div>
      </section>
    </main>
  );
};
