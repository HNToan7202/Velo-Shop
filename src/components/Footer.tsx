import React from 'react';
import { Link } from 'react-router-dom';
import { useStore } from '../context/StoreContext';

export const Footer: React.FC = () => {
  const { setIsChatOpen } = useStore();

  return (
    <footer id="velo-footer" className="site-footer" data-name="RoutineStyleFooter">
      <div className="footer-cols">
        <div className="footer-col">
          <h4 className="footer-heading">VỀ CHÚNG TÔI</h4>
          <Link to="/" className="footer-link">
            Giới thiệu
          </Link>
          <Link to="/" className="footer-link">
            Tuyển dụng
          </Link>
          <Link to="/" className="footer-link">
            Tin thời trang
          </Link>
          <Link to="/" className="footer-link">
            Hệ thống cửa hàng
          </Link>
        </div>

        <div className="footer-col">
          <h4 className="footer-heading">CHÍNH SÁCH KHÁCH HÀNG</h4>
          <Link to="/" className="footer-link">
            Chính sách bảo hành
          </Link>
          <Link to="/" className="footer-link">
            Chính sách đổi trả
          </Link>
          <Link to="/" className="footer-link">
            Khách hàng thân thiết
          </Link>
          <Link to="/" className="footer-link">
            Câu hỏi thường gặp
          </Link>
        </div>

        <div className="footer-col">
          <h4 className="footer-heading">HƯỚNG DẪN MUA SẮM</h4>
          <Link to="/" className="footer-link">
            Hướng dẫn mua Online
          </Link>
          <Link to="/" className="footer-link">
            Kiểm tra hạng Member
          </Link>
          <Link to="/cart" className="footer-link">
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
      </div>

      <p className="footer-wordmark">—VELO—</p>
    </footer>
  );
};
