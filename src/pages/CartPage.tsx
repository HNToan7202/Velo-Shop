import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { PRODUCTS, formatVND } from '../data/products';
import { TRANSLATIONS, localizeProduct } from '../data/i18n';
import { useStore } from '../context/StoreContext';
import { OrderRecord } from '../types/store';

export const CartPage: React.FC = () => {
  const {
    lang,
    cart,
    totalCartCount,
    promoApplied,
    applyPromoCode,
    updateQuantity,
    removeFromCart,
    placeOrder,
    userPhone,
    setIsChatOpen,
    showToast,
  } = useStore();
  const t = TRANSLATIONS[lang];

  const [promoInput, setPromoInput] = useState(
    promoApplied ? t.cart.promoAppliedText : '',
  );
  const [checkoutOpen, setCheckoutOpen] = useState(false);
  const [completedOrder, setCompletedOrder] = useState<OrderRecord | null>(null);

  const [customerName, setCustomerName] = useState('Đinh Thành Trung');
  const [phone, setPhone] = useState(userPhone || '0903 456 789');
  const [address, setAddress] = useState<string>(t.cart.defaultAddress);
  const [paymentIdx, setPaymentIdx] = useState(0);
  const paymentMethod = t.cart.paymentOptions[paymentIdx] || t.cart.paymentOptions[0];

  const subtotal = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const discount = promoApplied ? Math.round(subtotal * 0.2) : 0;
  const freeShipEligible = subtotal >= 499000;
  const shippingFee = cart.length === 0 || freeShipEligible ? 0 : 30000;
  const grandTotal = Math.max(0, subtotal - discount + shippingFee);

  const handleApplyPromo = () => {
    const rawCode = promoInput.split(' ')[0];
    const ok = applyPromoCode(rawCode);
    if (ok) {
      setPromoInput(t.cart.promoAppliedText);
    }
  };

  const handleOpenCheckout = () => {
    if (cart.length === 0) {
      showToast(t.cart.emptyCartToast);
      return;
    }
    setCheckoutOpen(true);
  };

  const handleConfirmOrder = (e: React.FormEvent) => {
    e.preventDefault();
    if (!customerName.trim() || !phone.trim() || !address.trim()) {
      showToast(t.cart.missingInfoToast);
      return;
    }
    const order = placeOrder({
      customerName: customerName.trim(),
      phone: phone.trim(),
      address: address.trim(),
      paymentMethod,
      subtotal,
      discount,
      shippingFee,
      total: grandTotal,
    });
    setCheckoutOpen(false);
    setCompletedOrder(order);
  };

  return (
    <main>
      <div className="breadcrumb-bar">
        <div className="breadcrumb-left">
          <span className="breadcrumb-trail">
            <Link to="/">{t.home.home}</Link> &nbsp;&gt;&nbsp; {t.cart.breadcrumbCart} (
            {totalCartCount} {t.cart.itemsUnit})
          </span>
        </div>
      </div>

      <section className="cart-body" data-name="CartBody">
        <div className="cart-items-col" data-name="CartItemsColumn">
          <div className="free-ship-banner">
            {freeShipEligible
              ? t.cart.freeShipOk
              : `${t.cart.freeShipMorePrefix} ${formatVND(Math.max(0, 499000 - subtotal))} ${t.cart.freeShipMoreSuffix}`}
          </div>

          <div className="cart-table-head">
            <span>{t.cart.colProduct}</span>
            <span>{t.cart.colPrice}</span>
            <span>{t.cart.colQty}</span>
            <span>{t.cart.colSubtotal}</span>
            <span />
          </div>

          {cart.length === 0 ? (
            <div className="order-empty-card">
              {completedOrder ? (
                <div className="order-success-box">
                  <p className="order-success-badge">{t.cart.orderSuccessBadge}</p>
                  <h3 className="order-success-title">
                    {t.cart.orderIdPrefix} {completedOrder.orderId}
                  </h3>
                  <p className="order-success-meta">
                    {t.cart.receiverPrefix} <strong>{completedOrder.customerName}</strong> ({completedOrder.phone})
                    <br />
                    {t.cart.addressPrefix} {completedOrder.address}
                    <br />
                    {t.cart.paymentPrefix} {completedOrder.paymentMethod} • {t.cart.totalPrefix}{' '}
                    <strong>{formatVND(completedOrder.total)}</strong>
                  </p>
                  <div className="order-success-actions">
                    <Link to="/" className="btn-primary-black">
                      {t.cart.continueShopping}
                    </Link>
                    <button
                      type="button"
                      className="outline-btn"
                      onClick={() => setIsChatOpen(true)}
                    >
                      {t.cart.trackInChat}
                    </button>
                  </div>
                </div>
              ) : (
                <>
                  <p style={{ margin: '0 0 16px', color: '#475569', fontSize: '14px' }}>
                    {t.cart.emptyCart}
                  </p>
                  <Link to="/" className="outline-btn">
                    {t.cart.continueShopping}
                  </Link>
                </>
              )}
            </div>
          ) : (
            cart.map((item) => {
              const matched = PRODUCTS.find((p) => p.id === item.productId);
              const localized = matched ? localizeProduct(matched, lang) : null;
              const displayName = localized
                ? localized.name.replace(/\.(Freesize|40mm|38mm)$/, '')
                : item.name;
              return (
              <div
                key={`${item.productId}-${item.colorName}-${item.size}`}
                className="cart-row"
              >
                <div className="cart-product-cell">
                  <Link to={`/product/${item.productId}`} className="cart-thumb">
                    <img src={item.image} alt={displayName} />
                  </Link>
                  <div>
                    <Link
                      to={`/product/${item.productId}`}
                      className="cart-item-title"
                      style={{ display: 'block' }}
                    >
                      {displayName}
                    </Link>
                    <p className="cart-item-variant">
                      {t.pdp.colorLabel} {item.colorName} • {item.size}
                    </p>
                  </div>
                </div>

                <span className="cart-unit-price">{formatVND(item.price)}</span>

                <div className="cart-qty-box">
                  <button
                    type="button"
                    aria-label={t.cart.decreaseQty}
                    onClick={() =>
                      updateQuantity(item.productId, item.colorName, item.size, -1)
                    }
                  >
                    −
                  </button>
                  <span>{item.quantity}</span>
                  <button
                    type="button"
                    aria-label={t.cart.increaseQty}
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
                  aria-label={`${t.cart.removeItemPrefix} ${item.name}`}
                  onClick={() =>
                    removeFromCart(item.productId, item.colorName, item.size)
                  }
                >
                  🗑️
                </button>
              </div>
            );
            })
          )}
        </div>

        <aside className="order-summary-card" data-name="OrderSummaryCard">
          <h2 className="summary-title">{t.cart.summaryTitle}</h2>

          <div className="promo-row">
            <input
              type="text"
              className="promo-input"
              value={promoInput}
              onChange={(e) => setPromoInput(e.target.value)}
              placeholder={t.cart.promoPlaceholder}
            />
            <button
              type="button"
              className="promo-apply-btn"
              onClick={handleApplyPromo}
            >
              {t.cart.apply}
            </button>
          </div>

          <div className="summary-line">
            <span className="summary-line-label">
              {t.cart.subtotal} ({totalCartCount} {t.cart.itemsUnit})
            </span>
            <span className="summary-line-val">{formatVND(subtotal)}</span>
          </div>

          <div className="summary-line">
            <span className="summary-line-label">{t.cart.discount}</span>
            <span className="summary-line-val discount">
              {discount > 0 ? `-${formatVND(discount)}` : '0 đ'}
            </span>
          </div>

          <div className="summary-line">
            <span className="summary-line-label">{t.cart.shipping}</span>
            <span className="summary-line-val free">
              {shippingFee === 0 ? t.cart.free : formatVND(shippingFee)}
            </span>
          </div>

          <div className="summary-total-row">
            <span className="summary-total-label">{t.cart.total}</span>
            <span className="summary-total-val">{formatVND(grandTotal)}</span>
          </div>

          <button
            type="button"
            className="btn-primary-black"
            onClick={handleOpenCheckout}
          >
            {t.cart.checkoutBtn}
          </button>
        </aside>
      </section>

      {checkoutOpen && (
        <div
          className="modal-backdrop"
          onClick={() => setCheckoutOpen(false)}
          role="dialog"
          aria-modal="true"
          aria-label={t.cart.checkoutModalAria}
        >
          <form
            className="modal-card checkout-modal"
            onClick={(e) => e.stopPropagation()}
            onSubmit={handleConfirmOrder}
          >
            <div className="track-sheet-head">
              <h4>{t.cart.checkoutTitle}</h4>
              <button
                type="button"
                className="track-close-btn"
                onClick={() => setCheckoutOpen(false)}
              >
                ✕
              </button>
            </div>

            <div className="track-field">
              <label className="track-label" htmlFor="co-name">
                {t.cart.receiverName}
              </label>
              <input
                id="co-name"
                type="text"
                className="track-input"
                value={customerName}
                onChange={(e) => setCustomerName(e.target.value)}
                required
              />
            </div>

            <div className="track-field">
              <label className="track-label" htmlFor="co-phone">
                {t.cart.phone}
              </label>
              <input
                id="co-phone"
                type="tel"
                className="track-input"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                required
              />
            </div>

            <div className="track-field">
              <label className="track-label" htmlFor="co-address">
                {t.cart.address}
              </label>
              <input
                id="co-address"
                type="text"
                className="track-input"
                value={address}
                onChange={(e) => setAddress(e.target.value)}
                required
              />
            </div>

            <div className="track-field">
              <span className="track-label">{t.cart.paymentMethod}</span>
              <div className="payment-options">
                {t.cart.paymentOptions.map((method, idx) => (
                  <label key={method} className="payment-option">
                    <input
                      type="radio"
                      name="paymentMethod"
                      checked={paymentIdx === idx}
                      onChange={() => setPaymentIdx(idx)}
                    />
                    <span>{method}</span>
                  </label>
                ))}
              </div>
            </div>

            <div className="summary-total-row" style={{ paddingTop: '10px' }}>
              <span className="summary-total-label">{t.cart.payNowLabel}</span>
              <span className="summary-total-val">{formatVND(grandTotal)}</span>
            </div>

            <button type="submit" className="btn-primary-black">
              {t.cart.confirmOrder}
            </button>
          </form>
        </div>
      )}
    </main>
  );
};
