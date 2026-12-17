import React, { useEffect, useMemo, useState } from 'react';
import { Link, useNavigate, useParams, useSearchParams } from 'react-router-dom';
import { PRODUCTS, formatSoldCount, formatVND } from '../data/products';
import { TRANSLATIONS, localizeProduct } from '../data/i18n';
import { useStore } from '../context/StoreContext';
import { ReviewItem } from '../types/store';

export const ProductDetailPage: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const { lang, addToCart, showToast } = useStore();
  const t = TRANSLATIONS[lang];

  const rawProduct = PRODUCTS.find((p) => p.id === id) || PRODUCTS[0];
  const product = localizeProduct(rawProduct, lang);

  const [selectedImgIdx, setSelectedImgIdx] = useState(0);
  const [selectedColorIdx, setSelectedColorIdx] = useState(0);
  const [selectedSizeIdx, setSelectedSizeIdx] = useState(0);
  const [quantity, setQuantity] = useState(1);
  const [openCare, setOpenCare] = useState(false);
  const [openReturn, setOpenReturn] = useState(false);
  const [relatedCardColor, setRelatedCardColor] = useState<Record<string, number>>({});

  const [customReviews, setCustomReviews] = useState<ReviewItem[]>([]);
  const reviews = useMemo(
    () => [...customReviews, ...t.pdp.defaultReviews],
    [customReviews, t.pdp.defaultReviews],
  );
  const [reviewAuthor, setReviewAuthor] = useState('');
  const [reviewRating, setReviewRating] = useState(5);
  const [reviewComment, setReviewComment] = useState('');

  useEffect(() => {
    const paramColor = Number(searchParams.get('color') || 0);
    const safeColorIdx =
      Number.isFinite(paramColor) && paramColor >= 0 && paramColor < product.colors.length
        ? paramColor
        : 0;
    setSelectedColorIdx(safeColorIdx);
    const swatchImg = product.colors[safeColorIdx]?.image;
    const gIdx = swatchImg ? product.gallery.indexOf(swatchImg) : 0;
    setSelectedImgIdx(gIdx >= 0 ? gIdx : 0);
    setSelectedSizeIdx(0);
    setQuantity(1);
    window.scrollTo(0, 0);
  }, [product.id, searchParams]);

  const handleSelectColor = (idx: number) => {
    setSelectedColorIdx(idx);
    const swatchImg = product.colors[idx]?.image;
    if (swatchImg) {
      const gIdx = product.gallery.indexOf(swatchImg);
      if (gIdx >= 0) {
        setSelectedImgIdx(gIdx);
      }
    }
  };

  const handleSelectThumb = (idx: number) => {
    setSelectedImgIdx(idx);
    const thumbUrl = product.gallery[idx];
    const matchedColorIdx = product.colors.findIndex((c) => c.image === thumbUrl);
    if (matchedColorIdx >= 0) {
      setSelectedColorIdx(matchedColorIdx);
    }
  };

  const relatedProducts = useMemo(() => {
    const sameCat = PRODUCTS.filter(
      (p) => p.id !== product.id && p.category === product.category,
    );
    const others = PRODUCTS.filter(
      (p) => p.id !== product.id && p.category !== product.category,
    );
    return [...sameCat, ...others]
      .slice(0, 4)
      .map((p) => localizeProduct(p, lang));
  }, [lang, product.id, product.category]);

  const activeColor = product.colors[selectedColorIdx] || product.colors[0];
  const activeSize = product.sizes[selectedSizeIdx] || product.sizes[0];
  const shortTitle = product.name.replace(/\.(Freesize|40mm|38mm)$/, '');

  const handleReviewSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!reviewAuthor.trim() || !reviewComment.trim()) {
      showToast(t.pdp.reviewError);
      return;
    }
    const newReview: ReviewItem = {
      id: `rev-${Date.now()}`,
      author: reviewAuthor.trim(),
      rating: reviewRating,
      date: new Date().toLocaleDateString(lang === 'en' ? 'en-US' : 'vi-VN'),
      variant: `${activeColor.name} • ${activeSize}`,
      comment: reviewComment.trim(),
    };
    setCustomReviews((prev) => [newReview, ...prev]);
    setReviewAuthor('');
    setReviewComment('');
    setReviewRating(5);
    showToast(t.pdp.reviewSuccess);
  };

  return (
    <main>
      <div className="breadcrumb-bar">
        <div className="breadcrumb-left">
          <span className="breadcrumb-trail">
            <Link to="/">{t.home.home}</Link> &nbsp;&gt;&nbsp;{' '}
            <Link to="/">{t.home.accessories}</Link> &nbsp;&gt;&nbsp; {shortTitle}
          </span>
        </div>
      </div>

      <section className="pdp-body" data-name="ProductDetailBody">
        <div className="pdp-gallery" data-name="GalleryColumn">
          <div className="pdp-main-img">
            <img
              key={product.gallery[selectedImgIdx] || activeColor?.image || product.image}
              src={product.gallery[selectedImgIdx] || activeColor?.image || product.image}
              alt={`${product.name} - ${activeColor?.name || ''}`}
              className="lux-variant-fade"
            />
          </div>
          <div className="pdp-thumbs">
            {product.gallery.map((imgUrl, idx) => (
              <button
                key={`${imgUrl}-${idx}`}
                type="button"
                className={`pdp-thumb ${selectedImgIdx === idx ? 'active' : ''}`}
                onClick={() => handleSelectThumb(idx)}
              >
                <img src={imgUrl} alt={`${product.name} ${t.pdp.imageWord} ${idx + 1}`} />
              </button>
            ))}
          </div>
        </div>

        <div className="pdp-info" data-name="ProductInfoColumn">
          <div className="pdp-meta-row">
            {product.discountPercent ? (
              <span className="flash-badge" style={{ background: '#1c1917', letterSpacing: '0.1em' }}>
                {t.home.privilegeBadge} −{product.discountPercent}%
              </span>
            ) : null}
            <span className="pdp-sku-rating">
              SKU: {product.sku} &nbsp;•&nbsp; ★ {product.rating.toFixed(1)} (
              {product.reviewCount + customReviews.length} {t.pdp.reviewsWord})
              &nbsp;•&nbsp; {t.pdp.soldWord}{' '}
              {formatSoldCount(product.soldCount, lang)}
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
            <p className="pdp-label">
              {t.pdp.colorLabel} {activeColor.name}
            </p>
            <div className="pdp-swatches">
              {product.colors.map((c, idx) => (
                <button
                  key={c.name}
                  type="button"
                  className={`pdp-swatch ${selectedColorIdx === idx ? 'active' : ''}`}
                  style={{ backgroundColor: c.hex }}
                  title={c.name}
                  aria-label={`${t.pdp.selectColor} ${c.name}`}
                  onClick={() => handleSelectColor(idx)}
                />
              ))}
            </div>
          </div>

          <div className="pdp-section-group">
            <p className="pdp-label">{t.pdp.sizeLabel}</p>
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
              <span className="pdp-label">{t.pdp.qtyLabel}</span>
              <div className="qty-stepper">
                <button
                  type="button"
                  aria-label={t.pdp.decreaseQty}
                  onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                >
                  −
                </button>
                <span>{quantity}</span>
                <button
                  type="button"
                  aria-label={t.pdp.increaseQty}
                  onClick={() => setQuantity((q) => Math.min(product.stock, q + 1))}
                >
                  +
                </button>
              </div>
              <span className="stock-text">
                {t.pdp.inStockPrefix} {product.stock} {t.pdp.inStockSuffix}
              </span>
            </div>

            <div className="pdp-cta-row">
              <button
                type="button"
                className="btn-primary-black"
                onClick={() =>
                  addToCart(product, activeColor.name, activeSize, quantity)
                }
              >
                {t.pdp.addToCart}
              </button>
              <button
                type="button"
                className="btn-primary-blue"
                onClick={() => {
                  addToCart(product, activeColor.name, activeSize, quantity);
                  navigate('/cart');
                }}
              >
                {t.pdp.buyNow}
              </button>
            </div>
          </div>

          <div className="pdp-desc-box">
            <h3>{t.pdp.descHeading}</h3>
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
              <span>{t.pdp.careHeading}</span>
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
              <span>{t.pdp.returnHeading}</span>
              <span>{openReturn ? '−' : '+'}</span>
            </button>
            {openReturn && (
              <div className="pdp-accordion-body">{t.pdp.returnBody}</div>
            )}
          </div>
        </div>
      </section>

      {/* Customer Reviews Section */}
      <section className="pdp-extra-section">
        <div className="pdp-reviews-grid">
          <div>
            <h2 className="section-heading">{t.pdp.reviewsHeading}</h2>
            <p className="reviews-summary-line">
              <strong>{product.rating.toFixed(1)}/5</strong> ★★★★★ • {t.pdp.basedOn}{' '}
              {product.reviewCount + customReviews.length} {t.pdp.purchases}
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
                    {rev.date} • {t.pdp.variantLabel} {rev.variant}
                  </p>
                  <p className="review-body">{rev.comment}</p>
                </article>
              ))}
            </div>
          </div>

          <form className="review-form-card" onSubmit={handleReviewSubmit}>
            <h3>{t.pdp.writeReview}</h3>
            <div className="track-field">
              <label className="track-label" htmlFor="rev-author">
                {t.pdp.yourName}
              </label>
              <input
                id="rev-author"
                type="text"
                className="track-input"
                placeholder={t.pdp.namePlaceholder}
                value={reviewAuthor}
                onChange={(e) => setReviewAuthor(e.target.value)}
              />
            </div>

            <div className="track-field">
              <span className="track-label">{t.pdp.chooseStars}</span>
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
                {t.pdp.yourComment}
              </label>
              <textarea
                id="rev-comment"
                className="track-input"
                rows={3}
                placeholder={t.pdp.commentPlaceholder}
                value={reviewComment}
                onChange={(e) => setReviewComment(e.target.value)}
              />
            </div>

            <button type="submit" className="btn-primary-black">
              {t.pdp.submitReview}
            </button>
          </form>
        </div>
      </section>

      {/* Related Products */}
      <section className="pdp-extra-section">
        <h2
          className="section-heading"
          style={{
            marginBottom: '24px',
            fontFamily: 'var(--font-editorial)',
            fontSize: '30px',
            fontWeight: 500,
          }}
        >
          {t.pdp.relatedHeading}
        </h2>
        <div className="lux-product-grid" style={{ padding: 0 }}>
          {relatedProducts.map((rel) => {
            const relColorIdx = relatedCardColor[rel.id] ?? 0;
            const relColor = rel.colors[relColorIdx] || rel.colors[0];
            const relImg = relColor?.image || rel.image;
            const relHref =
              relColorIdx > 0
                ? `/product/${rel.id}?color=${relColorIdx}`
                : `/product/${rel.id}`;
            const dotIdx = rel.name.lastIndexOf('.');
            const cleanTitle =
              dotIdx > 4 ? rel.name.slice(0, dotIdx).trim() : rel.name;
            return (
              <article key={rel.id} className="lux-product-card">
                <div className="lux-product-media">
                  <Link
                    to={relHref}
                    className="lux-product-img-link"
                  >
                    <img
                      key={relImg}
                      src={relImg}
                      alt={`${cleanTitle} - ${relColor?.name || ''}`}
                      className="lux-variant-fade"
                    />
                  </Link>
                  {rel.discountPercent ? (
                    <span className="lux-privilege-tag">
                      {t.home.privilegeBadge} −{rel.discountPercent}%
                    </span>
                  ) : null}
                </div>
                <div className="lux-product-body">
                  <div className="lux-product-top-meta">
                    <span className="lux-product-category">
                      {t.subcategories[rel.category] || rel.category}
                    </span>
                    <div className="lux-swatch-row">
                      {rel.colors.map((c, idx) => (
                        <button
                          key={c.name}
                          type="button"
                          className={`lux-swatch-dot ${relColorIdx === idx ? 'active' : ''}`}
                          style={{ backgroundColor: c.hex }}
                          title={c.name}
                          aria-label={`${t.home.colorPrefix} ${c.name}`}
                          onClick={() =>
                            setRelatedCardColor((prev) => ({
                              ...prev,
                              [rel.id]: idx,
                            }))
                          }
                        />
                      ))}
                    </div>
                  </div>
                  <Link
                    to={relHref}
                    className="lux-product-title"
                  >
                    {cleanTitle}
                  </Link>
                  <div className="lux-price-row">
                    <span className="lux-price-current">
                      {formatVND(rel.price)}
                    </span>
                    {rel.originalPrice && (
                      <span className="lux-price-original">
                        {formatVND(rel.originalPrice)}
                      </span>
                    )}
                  </div>
                  <div className="lux-social-proof">
                    <span className="lux-rating-pill">
                      <span className="lux-star">★</span> {rel.rating.toFixed(1)}
                      <span className="lux-review-num">
                        ({rel.reviewCount})
                      </span>
                    </span>
                    <span className="lux-sold-count">
                      {t.home.soldLabel} {formatSoldCount(rel.soldCount, lang)}
                    </span>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </section>
    </main>
  );
};
