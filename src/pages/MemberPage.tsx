import React from 'react';
import { Link } from 'react-router-dom';
import { formatVND } from '../data/products';
import { TRANSLATIONS } from '../data/i18n';
import { useStore } from '../context/StoreContext';

export const MemberPage: React.FC = () => {
  const {
    lang,
    userPhone,
    setIsLoginOpen,
    logoutUser,
    memberPoints,
    redeemPoints,
    orders,
  } = useStore();
  const t = TRANSLATIONS[lang];

  const tier = memberPoints >= 1000 ? 'GOLD MEMBER' : memberPoints >= 500 ? 'SILVER MEMBER' : 'GEN Z MEMBER';

  return (
    <main>
      <div className="breadcrumb-bar">
        <div className="breadcrumb-left">
          <span className="breadcrumb-trail">
            <Link to="/">{t.info.breadcrumbHome}</Link> &nbsp;&gt;&nbsp; {t.member.breadcrumb}
          </span>
        </div>
      </div>

      <section className="info-page-body">
        <div className="member-banner">
          <div>
            <span className="hero-badge">{tier}</span>
            <h1 className="info-title" style={{ color: '#ffffff', marginTop: '12px' }}>
              {userPhone ? `${t.member.greetingPrefix} ${userPhone}` : t.member.title}
            </h1>
            <p className="info-subtitle" style={{ color: '#cbd5e1' }}>
              {t.member.desc}
            </p>
          </div>
          <div className="member-points-box">
            <span className="member-points-label">{t.member.pointsLabel}</span>
            <strong className="member-points-val">{memberPoints} {t.member.pointsUnit}</strong>
            <div style={{ display: 'flex', gap: '8px', marginTop: '10px' }}>
              <button
                type="button"
                className="hero-cta"
                onClick={() => redeemPoints(200)}
              >
                {t.member.redeemBtn}
              </button>
              {!userPhone ? (
                <button
                  type="button"
                  className="outline-btn"
                  style={{ color: '#ffffff', borderColor: '#ffffff', background: 'transparent' }}
                  onClick={() => setIsLoginOpen(true)}
                >
                  {t.member.loginPhoneBtn}
                </button>
              ) : (
                <button
                  type="button"
                  className="outline-btn"
                  style={{ color: '#ffffff', borderColor: '#ffffff', background: 'transparent' }}
                  onClick={logoutUser}
                >
                  {t.member.logoutBtn}
                </button>
              )}
            </div>
          </div>
        </div>

        <div className="info-block-card">
          <h2>{t.member.orderHistoryTitle} ({orders.length})</h2>
          {orders.length === 0 ? (
            <p className="seo-desc" style={{ textAlign: 'left' }}>
              {t.member.noOrders}
            </p>
          ) : (
            <div className="member-orders-list">
              {orders.map((ord) => (
                <div key={ord.orderId} className="member-order-row">
                  <div>
                    <strong>{ord.orderId}</strong> • {ord.createdAt}
                    <p className="review-meta" style={{ margin: '4px 0 0' }}>
                      {ord.items.map((i) => `${i.name} x${i.quantity}`).join(', ')}
                    </p>
                    <p className="review-meta" style={{ margin: '2px 0 0', color: '#2563eb' }}>
                      {ord.status}
                    </p>
                  </div>
                  <div style={{ textAlign: 'right' }}>
                    <strong>{formatVND(ord.total)}</strong>
                    <p className="review-meta" style={{ margin: '4px 0 0' }}>
                      {ord.paymentMethod}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>
    </main>
  );
};
