import React, { useEffect, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { PRODUCTS, formatVND } from '../data/products';
import { useStore } from '../context/StoreContext';

export const ProductDetailPage: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { addToCart } = useStore();

  const product = PRODUCTS.find((p) => p.id === id) || PRODUCTS[0];

  const [selectedImgIdx, setSelectedImgIdx] = useState(0);
  const [selectedColorIdx, setSelectedColorIdx] = useState(0);
  const [selectedSizeIdx, setSelectedSizeIdx] = useState(0);
  const [quantity, setQuantity] = useState(1);
  const [openCare, setOpenCare] = useState(false);
  const [openReturn, setOpenReturn] = useState(false);

  useEffect(() => {
    setSelectedImgIdx(0);
    setSelectedColorIdx(0);
    setSelectedSizeIdx(0);
    setQuantity(1);
    window.scrollTo(0, 0);
  }, [product.id]);

  const activeColor = product.colors[selectedColorIdx] || product.colors[0];
  const activeSize = product.sizes[selectedSizeIdx] || product.sizes[0];
  const shortTitle = product.name.replace(/\.(Freesize|40mm|38mm)$/, '');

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
              {product.reviewCount} đánh giá)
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
    </main>
  );
};
