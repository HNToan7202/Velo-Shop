import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { formatVND } from '../data/products';
import { useStore } from '../context/StoreContext';

export const CartPage: React.FC = () => {
  const {
    cart,
    totalCartCount,
    promoApplied,
    applyPromoCode,
    updateQuantity,
    removeFromCart,
    clearCart,
    showToast,
  } = useStore();

  const [promoInput, setPromoInput] = useState(
    promoApplied ? 'GENZ20  (Đã áp dụng -20%)' : '',
  );
  const [checkoutDone, setCheckoutDone] = useState(false);

  const subtotal = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const discount = promoApplied ? Math.round(subtotal * 0.2) : 0;
  const freeShipEligible = subtotal >= 499000;
  const shippingFee = cart.length === 0 || freeShipEligible ? 0 : 30000;
  const grandTotal = Math.max(0, subtotal - discount + shippingFee);

  const handleApplyPromo = () => {
    const rawCode = promoInput.split(' ')[0];
    const ok = applyPromoCode(rawCode);
    if (ok) {
      setPromoInput('GENZ20  (Đã áp dụng -20%)');
    }
  };

  const handleCheckout = () => {
    if (cart.length === 0) {
      showToast('Giỏ hàng của bạn đang trống!');
      return;
    }
    setCheckoutDone(true);
    clearCart();
  };

  return (
    <main>
      <div className="breadcrumb-bar">
        <div className="breadcrumb-left">
          <span className="breadcrumb-trail">
            <Link to="/">Trang chủ</Link> &nbsp;&gt;&nbsp; Giỏ hàng của bạn (
            {totalCartCount} sản phẩm)
          </span>
        </div>
      </div>

      <section className="cart-body" data-name="CartBody">
        <div className="cart-items-col" data-name="CartItemsColumn">
          <div className="free-ship-banner">
            {freeShipEligible
              ? '🎉 Tuyệt vời! Đơn hàng của bạn đã đủ điều kiện MIỄN PHÍ VẬN CHUYỂN (từ 499K)'
              : `Mua thêm ${formatVND(499000 - subtotal)} để được MIỄN PHÍ VẬN CHUYỂN (từ 499K)`}
          </div>

          <div className="cart-table-head">
            <span>SẢN PHẨM</span>
            <span>ĐƠN GIÁ</span>
            <span>SỐ LƯỢNG</span>
            <span>TẠM TÍNH</span>
            <span />
          </div>

          {cart.length === 0 ? (
            <div
              style={{
                border: '1px solid #e5e7eb',
                padding: '40px 24px',
                textAlign: 'center',
              }}
            >
              <p style={{ margin: '0 0 16px', color: '#475569', fontSize: '14px' }}>
                {checkoutDone
                  ? 'Đặt hàng thành công! Cảm ơn bạn đã mua sắm tại VELO.'
                  : 'Giỏ hàng của bạn đang trống.'}
              </p>
              <Link to="/" className="outline-btn">
                TIẾP TỤC MUA SẮM →
              </Link>
            </div>
          ) : (
            cart.map((item) => (
              <div
                key={`${item.productId}-${item.colorName}-${item.size}`}
                className="cart-row"
              >
                <div className="cart-product-cell">
                  <Link to={`/product/${item.productId}`} className="cart-thumb">
                    <img src={item.image} alt={item.name} />
                  </Link>
                  <div>
                    <Link
                      to={`/product/${item.productId}`}
                      className="cart-item-title"
                      style={{ display: 'block' }}
                    >
                      {item.name}
                    </Link>
                    <p className="cart-item-variant">
                      Màu: {item.colorName} • {item.size}
                    </p>
                  </div>
                </div>

                <span className="cart-unit-price">{formatVND(item.price)}</span>

                <div className="cart-qty-box">
                  <button
                    type="button"
                    aria-label="Giảm số lượng"
                    onClick={() =>
                      updateQuantity(item.productId, item.colorName, item.size, -1)
                    }
                  >
                    −
                  </button>
                  <span>{item.quantity}</span>
                  <button
                    type="button"
                    aria-label="Tăng số lượng"
                    onClick={() =>
                      updateQuantity(item.productId, item.colorName, item.size, 1)
                    }
                  >
                    +
                  </button>
                </div>

                <span className="cart-line-total">
                  {formatVND(item.price * item.quantity)}
                </span>

                <button
                  type="button"
                  className="cart-remove-btn"
                  aria-label={`Xóa ${item.name}`}
                  onClick={() =>
                    removeFromCart(item.productId, item.colorName, item.size)
                  }
                >
                  🗑️
                </button>
              </div>
            ))
          )}
        </div>

        <aside className="order-summary-card" data-name="OrderSummaryCard">
          <h2 className="summary-title">TÓM TẮT ĐƠN HÀNG</h2>

          <div className="promo-row">
            <input
              type="text"
              className="promo-input"
              value={promoInput}
              onChange={(e) => setPromoInput(e.target.value)}
              placeholder="Nhập mã giảm giá (VD: GENZ20)"
            />
            <button
              type="button"
              className="promo-apply-btn"
              onClick={handleApplyPromo}
            >
              Áp dụng
            </button>
          </div>

          <div className="summary-line">
            <span className="summary-line-label">
              Tạm tính ({totalCartCount} sản phẩm)
            </span>
            <span className="summary-line-val">{formatVND(subtotal)}</span>
          </div>

          <div className="summary-line">
            <span className="summary-line-label">Giảm giá mã GENZ20</span>
            <span className="summary-line-val discount">
              {discount > 0 ? `-${formatVND(discount)}` : '0 đ'}
            </span>
          </div>

          <div className="summary-line">
            <span className="summary-line-label">Phí vận chuyển</span>
            <span className="summary-line-val free">
              {shippingFee === 0 ? 'Miễn phí' : formatVND(shippingFee)}
            </span>
          </div>

          <div className="summary-total-row">
            <span className="summary-total-label">TỔNG CỘNG</span>
            <span className="summary-total-val">{formatVND(grandTotal)}</span>
          </div>

          <button
            type="button"
            className="btn-primary-black"
            onClick={handleCheckout}
          >
            THANH TOÁN NGAY →
          </button>
        </aside>
      </section>
    </main>
  );
};
