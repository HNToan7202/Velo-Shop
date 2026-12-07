import React, { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { ANNOUNCEMENTS } from '../data/products';
import { useStore } from '../context/StoreContext';

export const Header: React.FC = () => {
  const [announcementIdx, setAnnouncementIdx] = useState(0);
  const [phoneInput, setPhoneInput] = useState('0903 456 789');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const {
    totalCartCount,
    searchQuery,
    setSearchQuery,
    setIsChatOpen,
    isLoginOpen,
    setIsLoginOpen,
    userPhone,
    loginUser,
  } = useStore();
  const navigate = useNavigate();
  const location = useLocation();

  const cycleAnnouncement = (dir: number) => {
    setAnnouncementIdx(
      (prev) => (prev + dir + ANNOUNCEMENTS.length) % ANNOUNCEMENTS.length,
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
          aria-label="Thông báo trước"
          onClick={() => cycleAnnouncement(-1)}
        >
          ‹
        </button>
        <p className="announcement-text">{ANNOUNCEMENTS[announcementIdx]}</p>
        <button
          type="button"
          className="announcement-arrow"
          aria-label="Thông báo tiếp"
          onClick={() => cycleAnnouncement(1)}
        >
          ›
        </button>
      </div>

      <header className="main-header" data-name="MainHeader">
        <button
          type="button"
          className="mobile-menu-btn"
          aria-label={mobileMenuOpen ? 'Đóng menu' : 'Mở menu'}
          onClick={() => setMobileMenuOpen((p) => !p)}
        >
          {mobileMenuOpen ? '✕' : '☰'}
        </button>

        <nav className="header-nav" aria-label="Điều hướng chính">
          <button
            type="button"
            className={`nav-link ${
              location.pathname === '/' && !activeTab && !activeFilter ? 'active' : ''
            }`}
            onClick={() => handleNavClick('Tất cả')}
          >
            Tất cả
          </button>
          <button
            type="button"
            className={`nav-link ${activeTab === 'non-khan' ? 'active' : ''}`}
            onClick={() => handleNavClick('Nón & Khăn')}
          >
            Nón &amp; Khăn
          </button>
          <button
            type="button"
            className={`nav-link ${activeTab === 'day-nit-dong-ho' ? 'active' : ''}`}
            onClick={() => handleNavClick('Dây Nịt & Đồng Hồ')}
          >
            Dây Nịt &amp; Đồng Hồ
          </button>
          <button
            type="button"
            className={`nav-link ${location.pathname === '/about' ? 'active' : ''}`}
            onClick={() => handleNavClick('Về VELO')}
          >
            Về VELO
          </button>
          <button
            type="button"
            className={`nav-link flash ${activeFilter === 'flash-sale' ? 'active' : ''}`}
            onClick={() => handleNavClick('FLASH SALE')}
          >
            FLASH SALE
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
              placeholder="Tìm kiếm"
              aria-label="Tìm kiếm phụ kiện"
              value={searchQuery}
              onChange={(e) => {
                setSearchQuery(e.target.value);
                if (location.pathname !== '/') {
                  navigate('/');
                }
              }}
            />
            <span aria-hidden="true">🔍</span>
          </div>

          {userPhone ? (
            <Link
              to="/member"
              className="header-icon-btn"
              title="Trang thành viên & đơn hàng"
            >
              <span>👤</span>
              <span className="login-label">{userPhone}</span>
            </Link>
          ) : (
            <button
              type="button"
              className="header-icon-btn"
              aria-label="Đăng nhập"
              onClick={() => setIsLoginOpen(true)}
            >
              <span>👤</span>
              <span className="login-label">Đăng nhập</span>
            </button>
          )}

          <button
            type="button"
            className="header-icon-btn header-icon-emoji"
            aria-label="Mở Stylist AI Tư Vấn"
            onClick={() => setIsChatOpen(true)}
          >
            💬
          </button>

          <Link to="/cart" className="cart-link" aria-label="Giỏ hàng">
            <span className="header-icon-emoji">🛍️</span>
            <span>({totalCartCount})</span>
          </Link>
        </div>
      </header>

      <div className="mobile-search-bar">
        <div className="search-box mobile-search-box">
          <input
            type="text"
            className="search-input"
            placeholder="Tìm kiếm dây nịt, nón, khăn, đồng hồ..."
            aria-label="Tìm kiếm phụ kiện"
            value={searchQuery}
            onChange={(e) => {
              setSearchQuery(e.target.value);
              if (location.pathname !== '/') {
                navigate('/');
              }
            }}
          />
          <span aria-hidden="true">🔍</span>
        </div>
      </div>

      {mobileMenuOpen && (
        <nav className="mobile-nav-drawer" aria-label="Menu di động">
          <button
            type="button"
            className={`mobile-nav-item ${
              location.pathname === '/' && !activeTab && !activeFilter ? 'active' : ''
            }`}
            onClick={() => handleNavClick('Tất cả')}
          >
            Tất cả phụ kiện
          </button>
          <button
            type="button"
            className={`mobile-nav-item ${activeTab === 'non-khan' ? 'active' : ''}`}
            onClick={() => handleNavClick('Nón & Khăn')}
          >
            Nón &amp; Khăn
          </button>
          <button
            type="button"
            className={`mobile-nav-item ${activeTab === 'day-nit-dong-ho' ? 'active' : ''}`}
            onClick={() => handleNavClick('Dây Nịt & Đồng Hồ')}
          >
            Dây Nịt &amp; Đồng Hồ
          </button>
          <button
            type="button"
            className="mobile-nav-item"
            onClick={() => handleNavClick('Về VELO')}
          >
            Về VELO
          </button>
          <button
            type="button"
            className="mobile-nav-item"
            onClick={() => {
              setMobileMenuOpen(false);
              navigate('/member');
            }}
          >
            Thành viên VELO
          </button>
          <button
            type="button"
            className="mobile-nav-item flash"
            onClick={() => handleNavClick('FLASH SALE')}
          >
            FLASH SALE
          </button>
        </nav>
      )}

      {isLoginOpen && (
        <div
          className="modal-backdrop"
          onClick={() => setIsLoginOpen(false)}
          role="dialog"
          aria-modal="true"
          aria-label="Đăng nhập VELO"
        >
          <div className="modal-card" onClick={(e) => e.stopPropagation()}>
            <div className="track-sheet-head">
              <h4>Đăng nhập thành viên VELO</h4>
              <button
                type="button"
                className="track-close-btn"
                onClick={() => setIsLoginOpen(false)}
              >
                ✕
              </button>
            </div>
            <p className="seo-desc" style={{ textAlign: 'left' }}>
              Đăng nhập bằng số điện thoại để tích điểm Gen Z Member và theo dõi đơn hàng nhanh chóng.
            </p>
            <div className="track-field">
              <label className="track-label" htmlFor="login-phone">
                Số điện thoại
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
              TIẾP TỤC
            </button>
          </div>
        </div>
      )}
    </>
  );
};
