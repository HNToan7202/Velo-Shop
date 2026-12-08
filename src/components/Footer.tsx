import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { TRANSLATIONS } from '../data/i18n';
import { useStore } from '../context/StoreContext';

export const Footer: React.FC = () => {
  const { lang, setIsChatOpen, showToast } = useStore();
  const t = TRANSLATIONS[lang];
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
          <h4 className="footer-heading">{t.footer.newsletterTitle}</h4>
          <p className="footer-subtext">{t.footer.newsletterSub}</p>
        </div>
        <form className="newsletter-form" onSubmit={handleNewsletter}>
          <input
            type="email"
            className="newsletter-input"
            placeholder={t.footer.newsletterPlaceholder}
            aria-label={t.footer.newsletterPlaceholder}
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
          <button type="submit" className="newsletter-btn">
            {t.footer.newsletterBtn}
          </button>
        </form>
      </div>

      <div className="footer-cols">
        <div className="footer-col">
          <h4 className="footer-heading">{t.footer.aboutHeading}</h4>
          <Link to="/about" className="footer-link">
            {t.footer.aboutLink}
          </Link>
          <Link to="/about" className="footer-link">
            {t.footer.storesLink}
          </Link>
          <Link to="/policy/faq" className="footer-link">
            {t.footer.faqLink}
          </Link>
          <span className="footer-link">Hotline: 1900 636 888</span>
          <span className="footer-link">Email: cskh@velo.vn</span>
        </div>

        <div className="footer-col">
          <h4 className="footer-heading">{t.footer.policiesHeading}</h4>
          <Link to="/policy/bao-hanh" className="footer-link">
            {t.footer.warrantyLink}
          </Link>
          <Link to="/policy/doi-tra" className="footer-link">
            {t.footer.returnLink}
          </Link>
          <Link to="/member" className="footer-link">
            {t.footer.loyaltyLink}
          </Link>
          <Link to="/policy/faq" className="footer-link">
            {t.footer.shippingLink}
          </Link>
        </div>

        <div className="footer-col">
          <h4 className="footer-heading">{t.footer.guideHeading}</h4>
          <Link to="/policy/huong-dan-mua" className="footer-link">
            {t.footer.guideLink}
          </Link>
          <Link to="/member" className="footer-link">
            {t.footer.memberLink}
          </Link>
          <Link to="/member" className="footer-link">
            {t.footer.pointsLink}
          </Link>
          <button
            type="button"
            className="footer-link"
            style={{ background: 'none', border: 'none', padding: 0, textAlign: 'left' }}
            onClick={() => setIsChatOpen(true)}
          >
            {t.footer.aiLink}
          </button>
        </div>

        <div className="footer-col">
          <h4 className="footer-heading">{t.footer.connectHeading}</h4>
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
