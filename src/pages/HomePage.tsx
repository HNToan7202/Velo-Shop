import React, { useEffect, useMemo, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import {
  HERO_SLIDES,
  PRODUCTS,
  SUBCATEGORIES,
  formatVND,
} from '../data/products';
import { TRANSLATIONS, localizeProduct } from '../data/i18n';
import { useStore } from '../context/StoreContext';

type SortOption = 'featured' | 'price-asc' | 'price-desc' | 'rating';

export const HomePage: React.FC = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const { lang, searchQuery, setSearchQuery } = useStore();
  const t = TRANSLATIONS[lang];

  const [slideIdx, setSlideIdx] = useState(0);
  const [cols, setCols] = useState<4 | 2>(4);
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);
  const [flashOnly, setFlashOnly] = useState(false);
  const [sortBy, setSortBy] = useState<SortOption>('featured');
  const [showSortMenu, setShowSortMenu] = useState(false);
  const [showFilterMenu, setShowFilterMenu] = useState(false);
  const [activePage, setActivePage] = useState(1);
  const [seoExpanded, setSeoExpanded] = useState(false);
  const [selectedCardColor, setSelectedCardColor] = useState<Record<string, number>>({});

  const activeTab = searchParams.get('tab');

  useEffect(() => {
    setFlashOnly(searchParams.get('filter') === 'flash-sale');
    if (searchParams.get('tab')) {
      setSelectedCategory(null);
      document.getElementById('product-grid')?.scrollIntoView({ behavior: 'smooth' });
    }
  }, [searchParams]);

  useEffect(() => {
    const timer = window.setInterval(() => {
      setSlideIdx((prev) => (prev + 1) % HERO_SLIDES.length);
    }, 6000);
    return () => window.clearInterval(timer);
  }, []);

  const currentSlide = HERO_SLIDES[slideIdx];
  const currentHeroText = t.hero[slideIdx] || t.hero[0];

  const PAGE_SIZE = 8;

  const filteredProducts = useMemo(() => {
    let list = PRODUCTS.map((p) => localizeProduct(p, lang));
    if (activeTab === 'non-khan') {
      list = list.filter((p) =>
        ['Nón - Băng Đô', 'Khăn Choàng', 'Găng Tay'].includes(p.category),
      );
    } else if (activeTab === 'day-nit-dong-ho') {
      list = list.filter((p) =>
        ['Thắt Lưng Y2K', 'Đồng Hồ'].includes(p.category),
      );
    }
    if (selectedCategory && selectedCategory !== 'Combo Streetwear') {
      list = list.filter((p) => p.category === selectedCategory);
    }
    if (flashOnly) {
      list = list.filter((p) => p.isFlashSale);
    }
    if (searchQuery.trim()) {
      const q = searchQuery.trim().toLowerCase();
      list = list.filter(
        (p) =>
          p.name.toLowerCase().includes(q) ||
          p.category.toLowerCase().includes(q),
      );
    }
    if (sortBy === 'price-asc') {
      list.sort((a, b) => a.price - b.price);
    } else if (sortBy === 'price-desc') {
      list.sort((a, b) => b.price - a.price);
    } else if (sortBy === 'rating') {
      list.sort((a, b) => b.rating - a.rating);
    }
    return list;
  }, [lang, activeTab, selectedCategory, flashOnly, searchQuery, sortBy]);

  const totalPages = Math.max(1, Math.ceil(filteredProducts.length / PAGE_SIZE));
  const safePage = Math.min(activePage, totalPages);
  const paginatedProducts = filteredProducts.slice(
    (safePage - 1) * PAGE_SIZE,
    safePage * PAGE_SIZE,
  );

  useEffect(() => {
    setActivePage(1);
  }, [selectedCategory, flashOnly, searchQuery, sortBy]);

  const handleHeroCta = () => {
    if (currentSlide.filterCategory) {
      setSelectedCategory(currentSlide.filterCategory);
    } else {
      setSelectedCategory(null);
    }
    document.getElementById('product-grid')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <main>
      {/* BreadcrumbBar */}
      <div className="breadcrumb-bar" data-name="BreadcrumbBar">
        <div className="breadcrumb-left">
          <span className="breadcrumb-count">
            {selectedCategory || flashOnly || searchQuery || activeTab
              ? `${filteredProducts.length} ${t.home.productsCountSuffix}`
              : t.home.productsCountDefault}
          </span>
          <span className="breadcrumb-trail">
            <Link to="/" onClick={() => setSelectedCategory(null)}>
              {t.home.home}
            </Link>{' '}
            &nbsp;&gt;&nbsp; {t.home.accessories}
          </span>
        </div>
        <div className="grid-toggle">
          <button
            type="button"
            className={`grid-toggle-btn ${cols === 4 ? 'active' : ''}`}
            onClick={() => setCols(4)}
          >
            {t.home.cols4}
          </button>
          <button
            type="button"
            className={`grid-toggle-btn ${cols === 2 ? 'active' : ''}`}
            onClick={() => setCols(2)}
          >
            {t.home.cols2}
          </button>
        </div>
      </div>

      {/* HeroCarouselBanner */}
      <section className="hero-banner" data-name="HeroCarouselBanner">
        <div className="hero-image-wrap">
          <img src={currentSlide.image} alt={currentHeroText.titleLine1} />
        </div>
        <div className="hero-gradient-overlay" />

        <div className="hero-content">
          <span className="hero-badge">{currentHeroText.badge}</span>
          <h1 className="hero-title">
            {currentHeroText.titleLine1}
            <br />
            {currentHeroText.titleLine2}
          </h1>
          <p className="hero-subtitle">{currentHeroText.subtitle}</p>
          <button type="button" className="hero-cta" onClick={handleHeroCta}>
            {currentHeroText.ctaText}
          </button>
        </div>

        <button
          type="button"
          className="hero-arrow prev"
          aria-label={t.home.prevSlide}
          onClick={() =>
            setSlideIdx(
              (prev) => (prev - 1 + HERO_SLIDES.length) % HERO_SLIDES.length,
            )
          }
        >
          ‹
        </button>
        <button
          type="button"
          className="hero-arrow next"
          aria-label={t.home.nextSlide}
          onClick={() => setSlideIdx((prev) => (prev + 1) % HERO_SLIDES.length)}
        >
          ›
        </button>

        <div className="hero-dots" aria-label={t.home.selectSlide}>
          {HERO_SLIDES.map((s, idx) => (
            <button
              key={s.id}
              type="button"
              className={`hero-dot ${idx === slideIdx ? 'active' : ''}`}
              aria-label={`Slide ${idx + 1}`}
              onClick={() => setSlideIdx(idx)}
            />
          ))}
        </div>
      </section>

      {/* SubcategoryCarousel */}
      <section className="subcategory-strip" data-name="SubcategoryCarousel">
        {SUBCATEGORIES.map((cat) => {
          const isActive = selectedCategory === cat.name;
          return (
            <button
              key={cat.id}
              type="button"
              className={`subcategory-card ${isActive ? 'active' : ''}`}
              onClick={() =>
                setSelectedCategory((prev) => (prev === cat.name ? null : cat.name))
              }
            >
              <div className="subcategory-img-box">
                <img src={cat.image} alt={t.subcategories[cat.name] || cat.name} />
              </div>
              <span className="subcategory-label">
                {t.subcategories[cat.name] || cat.name}
              </span>
            </button>
          );
        })}
      </section>

      {/* FilterSortBar */}
      <div className="filter-sort-bar" data-name="FilterSortBar">
        {(activeTab || selectedCategory || flashOnly || searchQuery) && (
          <div className="filter-chip-active">
            <span>
              {t.home.filtering}{' '}
              {[
                activeTab === 'non-khan'
                  ? t.nav.hatsScarves
                  : activeTab === 'day-nit-dong-ho'
                    ? t.nav.beltsWatches
                    : null,
                selectedCategory ? (t.subcategories[selectedCategory] || selectedCategory) : null,
                flashOnly ? 'Flash Sale' : null,
                searchQuery ? `"${searchQuery}"` : null,
              ]
                .filter(Boolean)
                .join(' • ')}
            </span>
            <button
              type="button"
              aria-label={t.home.clearFilter}
              onClick={() => {
                setSelectedCategory(null);
                setFlashOnly(false);
                setSearchQuery('');
                setSearchParams({});
              }}
            >
              ✕
            </button>
          </div>
        )}

        <button
          type="button"
          className={`outline-btn ${showSortMenu ? 'active' : ''}`}
          onClick={() => {
            setShowSortMenu((p) => !p);
            setShowFilterMenu(false);
          }}
        >
          ⇅ &nbsp;{t.home.sortBy}
        </button>
        <button
          type="button"
          className={`outline-btn ${showFilterMenu ? 'active' : ''}`}
          onClick={() => {
            setShowFilterMenu((p) => !p);
            setShowSortMenu(false);
          }}
        >
          ▽ &nbsp;{t.home.filter}
        </button>

        {showSortMenu && (
          <div className="dropdown-panel" role="menu">
            {[
              { id: 'featured', label: t.home.sortOptions.featured },
              { id: 'price-asc', label: t.home.sortOptions['price-asc'] },
              { id: 'price-desc', label: t.home.sortOptions['price-desc'] },
              { id: 'rating', label: t.home.sortOptions.rating },
            ].map((opt) => (
              <button
                key={opt.id}
                type="button"
                className={`dropdown-item ${sortBy === opt.id ? 'selected' : ''}`}
                onClick={() => {
                  setSortBy(opt.id as SortOption);
                  setShowSortMenu(false);
                }}
              >
                {opt.label}
              </button>
            ))}
          </div>
        )}

        {showFilterMenu && (
          <div className="dropdown-panel" role="menu">
            <button
              type="button"
              className={`dropdown-item ${flashOnly ? 'selected' : ''}`}
              onClick={() => {
                setFlashOnly((p) => !p);
                setShowFilterMenu(false);
              }}
            >
              {flashOnly ? '✓ ' : ''}{t.home.onlyFlashSale}
            </button>
            {SUBCATEGORIES.slice(0, 5).map((c) => (
              <button
                key={c.id}
                type="button"
                className={`dropdown-item ${selectedCategory === c.name ? 'selected' : ''}`}
                onClick={() => {
                  setSelectedCategory((prev) => (prev === c.name ? null : c.name));
                  setShowFilterMenu(false);
                }}
              >
                {selectedCategory === c.name ? '✓ ' : ''}
                {t.subcategories[c.name] || c.name}
              </button>
            ))}
          </div>
        )}
      </div>

      {/* ProductGrid */}
      <section
        id="product-grid"
        className={`product-grid ${cols === 2 ? 'cols-2' : ''}`}
        data-name="ProductGrid"
      >
        {paginatedProducts.map((product) => {
          const activeColorIdx = selectedCardColor[product.id] ?? 0;

          return (
            <article key={product.id} className="product-card">
              <div className="product-media">
                <Link to={`/product/${product.id}`}>
                  <img src={product.image} alt={product.name} />
                </Link>
                {product.isFlashSale && product.promoText && (
                  <div className="promo-strip">{product.promoText}</div>
                )}
              </div>

              <div className="product-info">
                <div className="swatch-row">
                  {product.colors.map((c, idx) => (
                    <button
                      key={c.name}
                      type="button"
                      className={`swatch-btn ${activeColorIdx === idx ? 'active' : ''}`}
                      style={{ backgroundColor: c.hex }}
                      title={c.name}
                      aria-label={`${t.home.colorPrefix} ${c.name}`}
                      onClick={() =>
                        setSelectedCardColor((prev) => ({
                          ...prev,
                          [product.id]: idx,
                        }))
                      }
                    />
                  ))}
                </div>
                <p className="product-price">{formatVND(product.price)}</p>
                <Link to={`/product/${product.id}`} className="product-title">
                  {product.name}
                </Link>
              </div>
            </article>
          );
        })}
      </section>

      {filteredProducts.length === 0 && (
        <div style={{ padding: '48px 24px', textAlign: 'center' }}>
          <p style={{ fontSize: '15px', color: '#475569' }}>
            {t.home.emptyText}
          </p>
          <button
            type="button"
            className="outline-btn"
            onClick={() => {
              setSelectedCategory(null);
              setFlashOnly(false);
              setSearchQuery('');
            }}
          >
            {t.home.viewAllBtn}
          </button>
        </div>
      )}

      {/* Pagination */}
      <nav className="pagination" aria-label={t.home.paginationLabel}>
        <button
          type="button"
          className="page-btn"
          aria-label={t.home.prevPage}
          onClick={() => setActivePage((p) => Math.max(1, p - 1))}
        >
          ‹
        </button>
        {Array.from({ length: totalPages }, (_, i) => i + 1).map((page) => (
          <button
            key={page}
            type="button"
            className={`page-btn ${safePage === page ? 'active' : ''}`}
            onClick={() => {
              setActivePage(page);
              document
                .getElementById('product-grid')
                ?.scrollIntoView({ behavior: 'smooth' });
            }}
          >
            {page}
          </button>
        ))}
        <button
          type="button"
          className="page-btn"
          aria-label={t.home.nextPage}
          onClick={() => setActivePage((p) => Math.min(totalPages, p + 1))}
        >
          ›
        </button>
      </nav>

      {/* CategorySEODescription */}
      <section className="seo-section" data-name="CategorySEODescription">
        <h2 className="seo-title">{t.home.seoTitle}</h2>
        <p className="seo-desc">
          {seoExpanded ? t.home.seoFull : t.home.seoShort}
        </p>
        <button
          type="button"
          className="seo-more-btn"
          onClick={() => setSeoExpanded((p) => !p)}
        >
          {seoExpanded ? t.home.showLess : t.home.readMore}
        </button>
      </section>
    </main>
  );
};
