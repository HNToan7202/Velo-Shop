import React, { useEffect, useMemo, useRef, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import {
  PRODUCTS,
  SUBCATEGORIES,
  formatSoldCount,
  formatVND,
} from '../data/products';
import { TRANSLATIONS, localizeProduct } from '../data/i18n';
import { useStore } from '../context/StoreContext';

type SortOption = 'featured' | 'best-selling' | 'price-asc' | 'price-desc' | 'rating';

const CHAPTER_WINDOWS: [number, number][] = [
  [0, 3.6],
  [3.6, 7.6],
  [7.6, 11.6],
  [11.6, 16.0],
];

function splitProductDisplayName(rawName: string): { title: string; spec: string | null } {
  const lastDot = rawName.lastIndexOf('.');
  if (lastDot > 4 && lastDot < rawName.length - 1) {
    return {
      title: rawName.slice(0, lastDot).trim(),
      spec: rawName.slice(lastDot + 1).trim(),
    };
  }
  return { title: rawName, spec: null };
}

export const HomePage: React.FC = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const { lang, searchQuery, setSearchQuery } = useStore();
  const t = TRANSLATIONS[lang];
  const ed = t.home.editorial;

  const videoRef = useRef<HTMLVideoElement | null>(null);
  const [isPlaying, setIsPlaying] = useState(true);
  const [videoTime, setVideoTime] = useState(0);
  const [activeChapter, setActiveChapter] = useState(0);
  const [showFilmModal, setShowFilmModal] = useState(false);
  const [visibleSpreads, setVisibleSpreads] = useState<Record<number, boolean>>({
    0: true,
  });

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
    const nodes = document.querySelectorAll<HTMLElement>('[data-spread-idx]');
    if (!nodes.length || typeof IntersectionObserver === 'undefined') {
      setVisibleSpreads({ 0: true, 1: true });
      return;
    }
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const idx = Number(entry.target.getAttribute('data-spread-idx') || 0);
            setVisibleSpreads((prev) => (prev[idx] ? prev : { ...prev, [idx]: true }));
          }
        });
      },
      { threshold: 0.16 },
    );
    nodes.forEach((n) => observer.observe(n));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!showFilmModal) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setShowFilmModal(false);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [showFilmModal]);

  const handleTimeUpdate = () => {
    const v = videoRef.current;
    if (!v) return;
    const cur = v.currentTime;
    setVideoTime(cur);
    const foundIdx = CHAPTER_WINDOWS.findIndex(([start, end]) => cur >= start && cur < end);
    if (foundIdx !== -1 && foundIdx !== activeChapter) {
      setActiveChapter(foundIdx);
    }
  };

  const handleSelectChapter = (idx: number) => {
    const [start] = CHAPTER_WINDOWS[idx] || [0, 4];
    setActiveChapter(idx);
    const v = videoRef.current;
    if (v) {
      v.currentTime = Math.min(15.8, start + 0.15);
      setVideoTime(v.currentTime);
    }
  };

  const togglePlayPause = () => {
    const v = videoRef.current;
    if (!v) return;
    if (v.paused) {
      v.play().catch(() => {});
      setIsPlaying(true);
    } else {
      v.pause();
      setIsPlaying(false);
    }
  };

  const openFilmModal = () => {
    if (videoRef.current && !videoRef.current.paused) {
      videoRef.current.pause();
    }
    setShowFilmModal(true);
  };

  const closeFilmModal = () => {
    setShowFilmModal(false);
    if (videoRef.current && isPlaying) {
      videoRef.current.play().catch(() => {});
    }
  };

  const currentChapter = ed.chapters[activeChapter] || ed.chapters[0];
  const loopProgress = Math.min(1, Math.max(0, videoTime / 16.0));
  const ringCircumference = 2 * Math.PI * 22;

  const localizedAllProducts = useMemo(
    () => PRODUCTS.map((p) => localizeProduct(p, lang)),
    [lang],
  );

  const categoryCounts = useMemo(() => {
    const counts: Record<string, number> = {};
    for (const p of PRODUCTS) {
      counts[p.category] = (counts[p.category] || 0) + 1;
    }
    return counts;
  }, []);

  const PAGE_SIZE = 8;

  const filteredProducts = useMemo(() => {
    let list = [...localizedAllProducts];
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
    if (sortBy === 'best-selling') {
      list.sort((a, b) => b.soldCount - a.soldCount);
    } else if (sortBy === 'price-asc') {
      list.sort((a, b) => a.price - b.price);
    } else if (sortBy === 'price-desc') {
      list.sort((a, b) => b.price - a.price);
    } else if (sortBy === 'rating') {
      list.sort((a, b) => b.rating - a.rating);
    }
    return list;
  }, [localizedAllProducts, activeTab, selectedCategory, flashOnly, searchQuery, sortBy]);

  const totalPages = Math.max(1, Math.ceil(filteredProducts.length / PAGE_SIZE));
  const safePage = Math.min(activePage, totalPages);
  const paginatedProducts = filteredProducts.slice(
    (safePage - 1) * PAGE_SIZE,
    safePage * PAGE_SIZE,
  );

  useEffect(() => {
    setActivePage(1);
  }, [selectedCategory, flashOnly, searchQuery, sortBy]);

  const jumpToCategory = (category: string | null) => {
    setSelectedCategory(category);
    document.getElementById('product-grid')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <main>
      {/* Hermès-Inspired Full-Width Editorial Video Hero */}
      <section className="hermes-hero" data-name="HermesEditorialVideoHero">
        <video
          ref={videoRef}
          className="hermes-hero-video"
          src="/assets/velo-editorial-hero.mp4"
          poster="/assets/editorial-atelier.jpg"
          autoPlay
          muted
          loop
          playsInline
          onTimeUpdate={handleTimeUpdate}
        />
        <div className="hermes-hero-scrim" />
        <div className="hermes-hero-frame" />

        <div className="hermes-hero-inner">
          <div className="hermes-hero-top">
            <span className="hermes-eyebrow">
              <span className="hermes-eyebrow-line" />
              {ed.eyebrow}
            </span>

            <button
              type="button"
              className="hermes-film-pill"
              onClick={openFilmModal}
            >
              <span>▶</span>
              <span>{ed.watchFilmBtn}</span>
            </button>
          </div>

          <div key={activeChapter} className="hermes-hero-copy">
            <p className="hermes-chapter-kicker">
              {currentChapter.numeral} / IV &nbsp;—&nbsp; {currentChapter.tag}
            </p>
            <h1 className="hermes-hero-title">{currentChapter.title}</h1>
            <p className="hermes-hero-subtitle">{currentChapter.subtitle}</p>
            <div className="hermes-cta-row">
              <button
                type="button"
                className="hermes-primary-cta"
                onClick={() => jumpToCategory(currentChapter.filterCategory)}
              >
                {currentChapter.cta} →
              </button>
            </div>
          </div>

          <div className="hermes-hero-bottom">
            <div className="hermes-chapters-bar" role="tablist">
              {ed.chapters.map((ch, idx) => {
                const [wStart, wEnd] = CHAPTER_WINDOWS[idx];
                let fillPct = 0;
                if (idx < activeChapter) {
                  fillPct = 100;
                } else if (idx === activeChapter) {
                  fillPct = Math.min(
                    100,
                    Math.max(0, ((videoTime - wStart) / (wEnd - wStart)) * 100),
                  );
                }

                return (
                  <button
                    key={ch.tag}
                    type="button"
                    role="tab"
                    aria-selected={idx === activeChapter}
                    className={`hermes-chapter-btn ${idx === activeChapter ? 'active' : ''}`}
                    onClick={() => handleSelectChapter(idx)}
                  >
                    <span className="hermes-chapter-track">
                      <span
                        className="hermes-chapter-fill"
                        style={{ width: `${fillPct}%` }}
                      />
                    </span>
                    <span className="hermes-chapter-num">{ch.numeral}</span>
                    <span className="hermes-chapter-label">{ch.tag}</span>
                  </button>
                );
              })}
            </div>

            <button
              type="button"
              className="hermes-play-toggle"
              aria-label={isPlaying ? ed.pauseVideo : ed.playVideo}
              title={isPlaying ? ed.pauseVideo : ed.playVideo}
              onClick={togglePlayPause}
            >
              <svg className="hermes-play-ring" viewBox="0 0 50 50">
                <circle
                  cx="25"
                  cy="25"
                  r="22"
                  fill="none"
                  stroke="rgba(28, 25, 23, 0.14)"
                  strokeWidth="1.5"
                />
                <circle
                  cx="25"
                  cy="25"
                  r="22"
                  fill="none"
                  stroke="#1c1917"
                  strokeWidth="1.5"
                  strokeDasharray={ringCircumference}
                  strokeDashoffset={ringCircumference * (1 - loopProgress)}
                />
              </svg>
              <span className="hermes-play-icon">{isPlaying ? '❚❚' : '▶'}</span>
            </button>
          </div>
        </div>
      </section>

      {/* Kinetic Artisanal Ribbon Marquee */}
      <div className="hermes-ribbon" aria-hidden="true">
        <div className="hermes-ribbon-track">
          {[...ed.marquee, ...ed.marquee, ...ed.marquee].map((phrase, idx) => (
            <span key={`${phrase}-${idx}`} className="hermes-ribbon-item">
              <span>{phrase}</span>
              <span className="hermes-ribbon-diamond">✦</span>
            </span>
          ))}
        </div>
      </div>

      {/* Hermès Content-to-Commerce Editorial Narrative */}
      <section className="hermes-narrative" data-name="HermesEditorialNarrative">
        <div className="hermes-narrative-header">
          <p className="hermes-narrative-eyebrow">{ed.storyEyebrow}</p>
          <h2 className="hermes-narrative-title">{ed.storyTitle}</h2>
          <p className="hermes-narrative-lead">{ed.storyLead}</p>
          <button
            type="button"
            className="hermes-scroll-link"
            onClick={() => jumpToCategory(null)}
          >
            {ed.storyCtaAll}
          </button>
        </div>

        <div className="hermes-spread-list">
          {ed.cards.map((spread, sIdx) => {
            const featuredItems = spread.featuredProductIds
              .map((pid) => localizedAllProducts.find((p) => p.id === pid))
              .filter((p): p is NonNullable<typeof p> => Boolean(p));

            return (
              <div
                key={spread.chapter}
                data-spread-idx={sIdx}
                className={`hermes-spread ${sIdx % 2 === 1 ? 'reverse' : ''} ${
                  visibleSpreads[sIdx] ? 'is-visible' : ''
                }`}
              >
                <div
                  className="hermes-spread-visual"
                  role="button"
                  tabIndex={0}
                  onClick={() => jumpToCategory(spread.category)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      jumpToCategory(spread.category);
                    }
                  }}
                >
                  <img src={spread.image} alt={spread.title} />
                  <div className="hermes-spread-caption">
                    <span className="hermes-spread-chapter">{spread.chapter}</span>
                    <h3 className="hermes-spread-heading">{spread.title}</h3>
                    <p className="hermes-spread-sub">{spread.caption}</p>
                  </div>
                </div>

                <div className="hermes-spread-objects">
                  <p className="hermes-objects-kicker">{ed.curatedLabel}</p>
                  <div className="hermes-objects-grid">
                    {featuredItems.map((item) => {
                      const { title } = splitProductDisplayName(item.name);
                      return (
                        <Link
                          key={item.id}
                          to={`/product/${item.id}`}
                          className="hermes-object-card"
                        >
                          <div>
                            <div className="hermes-object-img-wrap">
                              <img src={item.image} alt={title} />
                            </div>
                            <p className="hermes-object-cat">
                              {t.subcategories[item.category] || item.category}
                            </p>
                            <h4 className="hermes-object-name">{title}</h4>
                          </div>
                          <div>
                            <div className="hermes-object-sold-row">
                              <span>★ {item.rating.toFixed(1)}</span>
                              <span>
                                {t.home.soldLabel}{' '}
                                {formatSoldCount(item.soldCount, lang)}
                              </span>
                            </div>
                            <div className="hermes-object-footer">
                              <span className="hermes-object-price">
                                {formatVND(item.price)}
                              </span>
                              <span className="hermes-object-cta">
                                {ed.discoverItem}
                              </span>
                            </div>
                          </div>
                        </Link>
                      );
                    })}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Luxury Boutique 5x2 Symmetrical Category Showcase */}
      <section className="lux-category-section" data-name="SubcategoryCarousel">
        <div className="lux-category-header">
          <div>
            <p className="lux-section-eyebrow">{t.home.categoriesEyebrow}</p>
            <h2 className="lux-section-title">{t.home.categoriesTitle}</h2>
          </div>
          <div className="lux-breadcrumb-meta">
            <span className="breadcrumb-trail">
              <Link to="/" onClick={() => setSelectedCategory(null)}>
                {t.home.home}
              </Link>{' '}
              &nbsp;/&nbsp; {t.home.accessories}
            </span>
          </div>
        </div>

        <div className="lux-category-grid">
          {SUBCATEGORIES.map((cat, idx) => {
            const isActive = selectedCategory === cat.name;
            const count =
              cat.name === 'Combo Streetwear'
                ? PRODUCTS.length
                : categoryCounts[cat.name] || 1;
            return (
              <button
                key={cat.id}
                type="button"
                className={`lux-category-card ${isActive ? 'active' : ''}`}
                onClick={() => {
                  setSelectedCategory((prev) =>
                    prev === cat.name ? null : cat.name,
                  );
                  document
                    .getElementById('product-grid')
                    ?.scrollIntoView({ behavior: 'smooth' });
                }}
              >
                <div className="lux-category-pedestal">
                  <span className="lux-category-index">
                    {String(idx + 1).padStart(2, '0')}
                  </span>
                  <img
                    src={cat.image}
                    alt={t.subcategories[cat.name] || cat.name}
                  />
                </div>
                <div className="lux-category-caption">
                  <span className="lux-category-name">
                    {t.subcategories[cat.name] || cat.name}
                  </span>
                  <span className="lux-category-count">
                    {count} {t.home.productsCountSuffix.toLowerCase()}
                  </span>
                </div>
              </button>
            );
          })}
        </div>
      </section>

      {/* Luxury Catalog Toolbar (Count + Active Filters + Grid Toggle + Sort & Filter) */}
      <div className="lux-catalog-toolbar" data-name="FilterSortBar">
        <div className="lux-toolbar-left">
          <span className="lux-catalog-count">
            {selectedCategory || flashOnly || searchQuery || activeTab
              ? `${filteredProducts.length} ${t.home.productsCountSuffix}`
              : t.home.productsCountDefault}
          </span>

          {(activeTab || selectedCategory || flashOnly || searchQuery) && (
            <div className="lux-filter-pill">
              <span>
                {[
                  activeTab === 'non-khan'
                    ? t.nav.hatsScarves
                    : activeTab === 'day-nit-dong-ho'
                      ? t.nav.beltsWatches
                      : null,
                  selectedCategory
                    ? t.subcategories[selectedCategory] || selectedCategory
                    : null,
                  flashOnly ? t.home.privilegeBadge : null,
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
        </div>

        <div className="lux-toolbar-right">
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

          <button
            type="button"
            className={`lux-toolbar-btn ${showSortMenu ? 'active' : ''}`}
            onClick={() => {
              setShowSortMenu((p) => !p);
              setShowFilterMenu(false);
            }}
          >
            ⇅ &nbsp;{t.home.sortBy}
          </button>
          <button
            type="button"
            className={`lux-toolbar-btn ${showFilterMenu ? 'active' : ''}`}
            onClick={() => {
              setShowFilterMenu((p) => !p);
              setShowSortMenu(false);
            }}
          >
            ▽ &nbsp;{t.home.filter}
          </button>
        </div>

        {showSortMenu && (
          <div className="dropdown-panel" role="menu">
            {[
              { id: 'featured', label: t.home.sortOptions.featured },
              { id: 'best-selling', label: t.home.sortOptions['best-selling'] },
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
              {flashOnly ? '✓ ' : ''}
              {t.home.onlyFlashSale}
            </button>
            {SUBCATEGORIES.map((c) => (
              <button
                key={c.id}
                type="button"
                className={`dropdown-item ${selectedCategory === c.name ? 'selected' : ''}`}
                onClick={() => {
                  setSelectedCategory((prev) =>
                    prev === c.name ? null : c.name,
                  );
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

      {/* Luxury Boutique Product Grid */}
      <section
        id="product-grid"
        className={`lux-product-grid ${cols === 2 ? 'cols-2' : ''}`}
        data-name="ProductGrid"
      >
        {paginatedProducts.map((product) => {
          const activeColorIdx = selectedCardColor[product.id] ?? 0;
          const activeColor = product.colors[activeColorIdx] || product.colors[0];
          const activeImage = activeColor?.image || product.image;
          const productHref =
            activeColorIdx > 0
              ? `/product/${product.id}?color=${activeColorIdx}`
              : `/product/${product.id}`;
          const { title, spec } = splitProductDisplayName(product.name);

          return (
            <article key={product.id} className="lux-product-card">
              <div className="lux-product-media">
                <Link to={productHref} className="lux-product-img-link">
                  <img
                    key={activeImage}
                    src={activeImage}
                    alt={`${title} - ${activeColor?.name || ''}`}
                    className="lux-variant-fade"
                  />
                </Link>

                {product.discountPercent ? (
                  <span className="lux-privilege-tag">
                    {t.home.privilegeBadge} −{product.discountPercent}%
                  </span>
                ) : null}
              </div>

              <div className="lux-product-body">
                <div className="lux-product-top-meta">
                  <span className="lux-product-category">
                    {t.subcategories[product.category] || product.category}
                  </span>

                  <div className="lux-swatch-row">
                    {product.colors.map((c, idx) => (
                      <button
                        key={c.name}
                        type="button"
                        className={`lux-swatch-dot ${activeColorIdx === idx ? 'active' : ''}`}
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
                </div>

                <Link to={productHref} className="lux-product-title">
                  {title}
                </Link>

                {spec && <span className="lux-product-spec">{spec}</span>}

                <div className="lux-price-row">
                  <span className="lux-price-current">
                    {formatVND(product.price)}
                  </span>
                  {product.originalPrice && (
                    <span className="lux-price-original">
                      {formatVND(product.originalPrice)}
                    </span>
                  )}
                </div>

                <div className="lux-social-proof">
                  <span className="lux-rating-pill">
                    <span className="lux-star">★</span> {product.rating.toFixed(1)}
                    <span className="lux-review-num">({product.reviewCount})</span>
                  </span>
                  <span className="lux-sold-count">
                    {t.home.soldLabel} {formatSoldCount(product.soldCount, lang)}
                  </span>
                </div>
              </div>
            </article>
          );
        })}
      </section>

      {filteredProducts.length === 0 && (
        <div style={{ padding: '56px 24px', textAlign: 'center' }}>
          <p style={{ fontSize: '15px', color: '#57534e', marginBottom: '16px' }}>
            {t.home.emptyText}
          </p>
          <button
            type="button"
            className="lux-toolbar-btn"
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
      <nav className="pagination lux-pagination" aria-label={t.home.paginationLabel}>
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
        <h2 className="seo-title" style={{ fontFamily: 'var(--font-editorial)', fontWeight: 500, fontSize: '32px' }}>
          {t.home.seoTitle}
        </h2>
        <p className="seo-desc">
          {seoExpanded ? t.home.seoFull : t.home.seoShort}
        </p>
        <button
          type="button"
          className="lux-toolbar-btn"
          onClick={() => setSeoExpanded((p) => !p)}
        >
          {seoExpanded ? t.home.showLess : t.home.readMore}
        </button>
      </section>

      {/* Standalone Fashion Campaign MP4 Cinema Modal */}
      {showFilmModal && (
        <div
          className="hermes-film-modal-backdrop"
          role="dialog"
          aria-modal="true"
          onClick={closeFilmModal}
        >
          <div
            className="hermes-film-modal"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="hermes-film-modal-top">
              <h3 className="hermes-film-modal-title">
                VELO — Maison d’Accessoires (2026)
              </h3>
              <div className="hermes-film-modal-actions">
                <a
                  href="/assets/velo-fashion-film-2026.mp4"
                  download="VELO-Hermes-Editorial-2026.mp4"
                  className="hermes-download-link"
                >
                  ↓ {ed.downloadMp4}
                </a>
                <button
                  type="button"
                  className="hermes-modal-close"
                  aria-label={ed.closeModal}
                  onClick={closeFilmModal}
                >
                  ✕
                </button>
              </div>
            </div>
            <video
              className="hermes-film-player"
              src="/assets/velo-fashion-film-2026.mp4"
              poster="/assets/editorial-atelier.jpg"
              controls
              autoPlay
              playsInline
            />
          </div>
        </div>
      )}
    </main>
  );
};
