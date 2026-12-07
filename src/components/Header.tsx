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

  const handleNavClick = (tab: string) => {
    setMobileMenuOpen(false);
    if (tab === 'FLASH SALE') {
      navigate('/?filter=flash-sale');
    } else if (tab === 'Về VELO') {
      navigate('/about');
    } else if (tab === 'Phụ Kiện') {
      navigate('/');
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
            className="nav-link"
            onClick={() => handleNavClick('Nam')}
          >
            Nam
          </button>
          <button
            type="button"
            className="nav-link"
            onClick={() => handleNavClick('Nữ')}
          >
            Nữ
          </button>
          <button
            type="button"
            className={`nav-link ${location.pathname === '/' ? 'active' : ''}`}
            onClick={() => handleNavClick('Phụ Kiện')}
          >
            Phụ Kiện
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
            className="nav-link flash"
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
            className="mobile-nav-item"
            onClick={() => handleNavClick('Nam')}
          >
            Nam
          </button>
          <button
            type="button"
            className="mobile-nav-item"
            onClick={() => handleNavClick('Nữ')}
          >
            Nữ
          </button>
          <button
            type="button"
            className="mobile-nav-item active"
            onClick={() => handleNavClick('Phụ Kiện')}
          >
            Phụ Kiện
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
