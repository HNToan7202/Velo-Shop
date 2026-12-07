import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { useStore } from '../context/StoreContext';

export const Footer: React.FC = () => {
  const { setIsChatOpen, showToast } = useStore();
  const [email, setEmail] = useState('');

  const handleNewsletter = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim() || !email.includes('@')) {
      showToast('Vui lòng nhập email hợp lệ!');
      return;
    }
    showToast(`Đã đăng ký nhận ưu đãi VELO qua ${email.trim()}`);
    setEmail('');
  };

  return (
    <footer id="velo-footer" className="site-footer" data-name="RoutineStyleFooter">
      <div className="footer-newsletter">
        <div>
          <h4 className="footer-heading">ĐĂNG KÝ NHẬN ƯU ĐÃI GEN Z DROP</h4>
          <p className="footer-subtext">
            Nhận thông báo Flash Sale 50% và mã giảm giá độc quyền qua Email.
          </p>
        </div>
        <form className="newsletter-form" onSubmit={handleNewsletter}>
          <input
            type="email"
            className="newsletter-input"
            placeholder="Nhập email của bạn..."
            aria-label="Email nhận bản tin"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
          <button type="submit" className="newsletter-btn">
            ĐĂNG KÝ
          </button>
        </form>
      </div>

      <div className="footer-cols">
        <div className="footer-col">
          <h4 className="footer-heading">VỀ CHÚNG TÔI</h4>
          <Link to="/about" className="footer-link">
            Giới thiệu VELO
          </Link>
          <Link to="/about" className="footer-link">
            Hệ thống cửa hàng
          </Link>
          <Link to="/policy/faq" className="footer-link">
            Câu hỏi thường gặp
          </Link>
          <span className="footer-link">Hotline: 1900 636 888</span>
          <span className="footer-link">Email: cskh@velo.vn</span>
        </div>

        <div className="footer-col">
          <h4 className="footer-heading">CHÍNH SÁCH KHÁCH HÀNG</h4>
          <Link to="/policy/bao-hanh" className="footer-link">
            Chính sách bảo hành
          </Link>
          <Link to="/policy/doi-tra" className="footer-link">
            Chính sách đổi trả 30 ngày
          </Link>
          <Link to="/member" className="footer-link">
            Khách hàng thân thiết
          </Link>
          <Link to="/policy/faq" className="footer-link">
            Chính sách vận chuyển
          </Link>
        </div>

        <div className="footer-col">
          <h4 className="footer-heading">HƯỚNG DẪN MUA SẮM</h4>
          <Link to="/policy/huong-dan-mua" className="footer-link">
            Hướng dẫn mua Online
          </Link>
          <Link to="/member" className="footer-link">
            Kiểm tra hạng Member
          </Link>
          <Link to="/member" className="footer-link">
            Đổi điểm tích lũy
          </Link>
          <button
            type="button"
            className="footer-link"
            style={{ background: 'none', border: 'none', padding: 0, textAlign: 'left' }}
            onClick={() => setIsChatOpen(true)}
          >
            Tư vấn AI Stylist 24/7
          </button>
        </div>

        <div className="footer-col">
          <h4 className="footer-heading">KẾT NỐI VỚI VELO</h4>
          <a href="https://facebook.com" target="_blank" rel="noreferrer" className="footer-link">
            Facebook Official
          </a>
          <a href="https://instagram.com" target="_blank" rel="noreferrer" className="footer-link">
            Instagram @velo.streetwear
          </a>
          <a href="https://tiktok.com" target="_blank" rel="noreferrer" className="footer-link">
            TikTok @velo.vn
          </a>
          <a href="https://shopee.vn" target="_blank" rel="noreferrer" className="footer-link">
            Shopee Mall VELO
          </a>
        </div>
      </div>

      <div className="footer-bottom">
        <p className="footer-wordmark">—VELO—</p>
        <p className="footer-subtext">
          © 2026 VELO Streetwear Accessories • 123 Nguyễn Huệ, Q.1, TP.HCM
        </p>
      </div>
    </footer>
  );
};
