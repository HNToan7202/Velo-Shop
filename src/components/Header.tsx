import React, { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { ANNOUNCEMENTS } from '../data/products';
import { TRANSLATIONS } from '../data/i18n';
import { useStore } from '../context/StoreContext';

const IconSearch = () => (
  <svg className="lux-icon" viewBox="0 0 24 24" aria-hidden="true">
    <circle cx="11" cy="11" r="6.5" />
    <path d="M16 16l4.5 4.5" />
  </svg>
);
const IconUser = () => (
  <svg className="lux-icon" viewBox="0 0 24 24" aria-hidden="true">
    <circle cx="12" cy="8.5" r="3.6" />
    <path d="M4.5 20c.8-3.6 3.8-5.6 7.5-5.6s6.7 2 7.5 5.6" />
  </svg>
);
const IconChat = () => (
  <svg className="lux-icon" viewBox="0 0 24 24" aria-hidden="true">
    <path d="M4 5.5h16v10.5H9.5L5.5 19.5V16H4z" />
  </svg>
);
const IconBag = () => (
  <svg className="lux-icon" viewBox="0 0 24 24" aria-hidden="true">
    <path d="M5 8h14l-1 12H6z" />
    <path d="M9 8V6.5a3 3 0 016 0V8" />
  </svg>
);

export const Header: React.FC = () => {
  const [announcementIdx, setAnnouncementIdx] = useState(0);
  const [phoneInput, setPhoneInput] = useState('0903 456 789');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const {
    lang,
    toggleLang,
    totalCartCount,
    searchQuery,
    setSearchQuery,
    setIsChatOpen,
    isLoginOpen,
    setIsLoginOpen,
    userPhone,
    loginUser,
  } = useStore();
  const t = TRANSLATIONS[lang];
  const navigate = useNavigate();
  const location = useLocation();

  const cycleAnnouncement = (dir: number) => {
    setAnnouncementIdx(
      (prev) => (prev + dir + t.announcements.length) % t.announcements.length,
    );
  };

  const activeSearch = new URLSearchParams(location.search);
  const activeTab = activeSearch.get('tab');
  const activeFilter = activeSearch.get('filter');

  const handleNavClick = (tab: string) => {
    setMobileMenuOpen(false);
    if (tab === 'FLASH SALE') {
      navigate('/?filter=flash-sale');
    } else if (tab === 'Về VELO') {
      navigate('/about');
    } else if (tab === 'Nón & Khăn') {
      navigate('/?tab=non-khan');
    } else if (tab === 'Dây Nịt & Đồng Hồ') {
      navigate('/?tab=day-nit-dong-ho');
    } else {
      navigate('/');
    }
  };

  return (
    <>
      <div className="announcement-bar" data-name="AnnouncementBar">
        <button
          type="button"
          className="announcement-arrow"
          aria-label={t.header.prevAnnouncement}
          onClick={() => cycleAnnouncement(-1)}
        >
          ‹
        </button>
        <p className="announcement-text">
          {t.announcements[announcementIdx % t.announcements.length] || ANNOUNCEMENTS[0]}
        </p>
        <button
          type="button"
          className="announcement-arrow"
          aria-label={t.header.nextAnnouncement}
          onClick={() => cycleAnnouncement(1)}
        >
          ›
        </button>
      </div>

      <header className="main-header" data-name="MainHeader">
        <button
          type="button"
          className="mobile-menu-btn"
          aria-label={mobileMenuOpen ? t.header.closeMenu : t.header.openMenu}
          onClick={() => setMobileMenuOpen((p) => !p)}
        >
          {mobileMenuOpen ? '✕' : '☰'}
        </button>

        <nav className="header-nav" aria-label={t.header.mainNavLabel}>
          <button
            type="button"
            className={`nav-link ${
              location.pathname === '/' && !activeTab && !activeFilter ? 'active' : ''
            }`}
            onClick={() => handleNavClick('Tất cả')}
          >
            {t.nav.all}
          </button>
          <button
            type="button"
            className={`nav-link ${activeTab === 'non-khan' ? 'active' : ''}`}
            onClick={() => handleNavClick('Nón & Khăn')}
          >
            {t.nav.hatsScarves}
          </button>
          <button
            type="button"
            className={`nav-link ${activeTab === 'day-nit-dong-ho' ? 'active' : ''}`}
            onClick={() => handleNavClick('Dây Nịt & Đồng Hồ')}
          >
            {t.nav.beltsWatches}
          </button>
          <button
            type="button"
            className={`nav-link ${location.pathname === '/about' ? 'active' : ''}`}
            onClick={() => handleNavClick('Về VELO')}
          >
            {t.nav.about}
          </button>
          <button
            type="button"
            className={`nav-link flash ${activeFilter === 'flash-sale' ? 'active' : ''}`}
            onClick={() => handleNavClick('FLASH SALE')}
          >
            {t.nav.flashSale}
          </button>
        </nav>

        <Link to="/" className="header-logo" onClick={() => setMobileMenuOpen(false)}>
          VELO
        </Link>

        <div className="header-actions">
          <div className="search-box desktop-search">
            <input
              type="text"
              className="search-input"
              placeholder={t.header.searchPlaceholder}
              aria-label={t.header.searchPlaceholder}
              value={searchQuery}
              onChange={(e) => {
                setSearchQuery(e.target.value);
                if (location.pathname !== '/') {
                  navigate('/');
                }
              }}
            />
            <IconSearch />
          </div>

          {userPhone ? (
            <Link
              to="/member"
              className="header-icon-btn"
              title={t.nav.member}
            >
              <IconUser />
              <span className="login-label">{userPhone}</span>
            </Link>
          ) : (
            <button
              type="button"
              className="header-icon-btn"
              aria-label={t.header.login}
              onClick={() => setIsLoginOpen(true)}
            >
              <IconUser />
              <span className="login-label">{t.header.login}</span>
            </button>
          )}

          <button
            type="button"
            className="header-icon-btn"
            aria-label={t.chat.headerTitle}
            onClick={() => setIsChatOpen(true)}
          >
            <IconChat />
          </button>

          <Link to="/cart" className="cart-link" aria-label={t.cart.breadcrumbCart}>
            <IconBag />
            {totalCartCount > 0 && (
              <span className="cart-badge">{totalCartCount}</span>
            )}
          </Link>

          <button
            type="button"
            className="lang-toggle-btn"
            onClick={toggleLang}
            aria-label={t.header.langToggleAria}
            title={t.header.langToggleTitle}
          >
            {lang === 'vi' ? 'EN' : 'VI'}
          </button>
        </div>
      </header>

      <div className="mobile-search-bar">
        <div className="search-box mobile-search-box">
          <input
            type="text"
            className="search-input"
            placeholder={t.header.mobileSearchPlaceholder}
            aria-label={t.header.searchPlaceholder}
            value={searchQuery}
            onChange={(e) => {
              setSearchQuery(e.target.value);
              if (location.pathname !== '/') {
                navigate('/');
              }
            }}
          />
          <IconSearch />
        </div>
      </div>

      {mobileMenuOpen && (
        <nav className="mobile-nav-drawer" aria-label={t.header.mobileNavLabel}>
          <button
            type="button"
            className={`mobile-nav-item ${
              location.pathname === '/' && !activeTab && !activeFilter ? 'active' : ''
            }`}
            onClick={() => handleNavClick('Tất cả')}
          >
            {t.nav.allMobile}
          </button>
          <button
            type="button"
            className={`mobile-nav-item ${activeTab === 'non-khan' ? 'active' : ''}`}
            onClick={() => handleNavClick('Nón & Khăn')}
          >
            {t.nav.hatsScarves}
          </button>
          <button
            type="button"
            className={`mobile-nav-item ${activeTab === 'day-nit-dong-ho' ? 'active' : ''}`}
            onClick={() => handleNavClick('Dây Nịt & Đồng Hồ')}
          >
            {t.nav.beltsWatches}
          </button>
          <button
            type="button"
            className="mobile-nav-item"
            onClick={() => handleNavClick('Về VELO')}
          >
            {t.nav.about}
          </button>
          <button
            type="button"
            className="mobile-nav-item"
            onClick={() => {
              setMobileMenuOpen(false);
              navigate('/member');
            }}
          >
            {t.nav.member}
          </button>
          <button
            type="button"
            className="mobile-nav-item flash"
            onClick={() => handleNavClick('FLASH SALE')}
          >
            {t.nav.flashSale}
          </button>
        </nav>
      )}

      {isLoginOpen && (
        <div
          className="modal-backdrop"
          onClick={() => setIsLoginOpen(false)}
          role="dialog"
          aria-modal="true"
          aria-label={t.header.loginTitle}
        >
          <div className="modal-card" onClick={(e) => e.stopPropagation()}>
            <div className="track-sheet-head">
              <h4>{t.header.loginTitle}</h4>
              <button
                type="button"
                className="track-close-btn"
                onClick={() => setIsLoginOpen(false)}
              >
                ✕
              </button>
            </div>
            <p className="seo-desc" style={{ textAlign: 'left' }}>
              {t.header.loginDesc}
            </p>
            <div className="track-field">
              <label className="track-label" htmlFor="login-phone">
                {t.header.phoneLabel}
              </label>
              <input
                id="login-phone"
                type="tel"
                className="track-input"
                value={phoneInput}
                onChange={(e) => setPhoneInput(e.target.value)}
                placeholder="VD: 0903 456 789"
              />
            </div>
            <button
              type="button"
              className="btn-primary-black"
              onClick={() => {
                if (phoneInput.trim()) loginUser(phoneInput.trim());
              }}
            >
              {t.header.continueBtn}
            </button>
          </div>
        </div>
      )}
    </>
  );
};
