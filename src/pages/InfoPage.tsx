import React from 'react';
import { Link, useParams } from 'react-router-dom';
import { TRANSLATIONS } from '../data/i18n';
import { useStore } from '../context/StoreContext';

type InfoKey = 'about' | 'warranty' | 'return' | 'faq' | 'guide';

const SLUG_TO_KEY: Record<string, InfoKey> = {
  about: 'about',
  'bao-hanh': 'warranty',
  'doi-tra': 'return',
  faq: 'faq',
  'huong-dan-mua': 'guide',
};

export const InfoPage: React.FC<{ defaultSlug?: string }> = ({ defaultSlug }) => {
  const { slug } = useParams<{ slug: string }>();
  const { lang } = useStore();
  const t = TRANSLATIONS[lang];
  const rawSlug = defaultSlug || slug || 'about';
  const pageKey: InfoKey = SLUG_TO_KEY[rawSlug] || 'about';
  const content = t.info.pages[pageKey];

  return (
    <main>
      <div className="breadcrumb-bar">
        <div className="breadcrumb-left">
          <span className="breadcrumb-trail">
            <Link to="/">{t.info.breadcrumbHome}</Link> &nbsp;&gt;&nbsp; {content.title}
          </span>
        </div>
      </div>

      <section className="info-page-body">
        <div className="info-hero-card">
          <h1 className="info-title">{content.title}</h1>
          <p className="info-subtitle">{content.subtitle}</p>
        </div>

        <div className="info-blocks">
          {content.sections.map((section) => (
            <article key={section.heading} className="info-block-card">
              <h2>{section.heading}</h2>
              <ul>
                {section.items.map((pt) => (
                  <li key={pt}>{pt}</li>
                ))}
              </ul>
            </article>
          ))}
        </div>

        <div className="info-quick-links">
          <Link to="/about" className="outline-btn">
            {t.info.tabs.about}
          </Link>
          <Link to="/policy/bao-hanh" className="outline-btn">
            {t.info.tabs.warranty}
          </Link>
          <Link to="/policy/doi-tra" className="outline-btn">
            {t.info.tabs.return}
          </Link>
          <Link to="/policy/faq" className="outline-btn">
            {t.info.tabs.faq}
          </Link>
          <Link to="/policy/huong-dan-mua" className="outline-btn">
            {t.info.tabs.guide}
          </Link>
          <Link to="/" className="btn-primary-black" style={{ flex: 'none', padding: '10px 20px' }}>
            {t.cart.continueShopping}
          </Link>
        </div>
      </section>
    </main>
  );
};
