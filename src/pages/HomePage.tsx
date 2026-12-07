import React, { useEffect, useMemo, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import {
  HERO_SLIDES,
  PRODUCTS,
  SUBCATEGORIES,
  formatVND,
} from '../data/products';
import { useStore } from '../context/StoreContext';

type SortOption = 'featured' | 'price-asc' | 'price-desc' | 'rating';

export const HomePage: React.FC = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const { searchQuery, setSearchQuery, addToCart } = useStore();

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

  const PAGE_SIZE = 8;

  const filteredProducts = useMemo(() => {
    let list = [...PRODUCTS];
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
  }, [activeTab, selectedCategory, flashOnly, searchQuery, sortBy]);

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
            {selectedCategory || flashOnly || searchQuery
              ? `${filteredProducts.length} Sản phẩm`
              : '71 Sản phẩm'}
          </span>
          <span className="breadcrumb-trail">
            <Link to="/" onClick={() => setSelectedCategory(null)}>
              Trang chủ
            </Link>{' '}
            &nbsp;&gt;&nbsp; Phụ Kiện
          </span>
        </div>
        <div className="grid-toggle">
          <button
            type="button"
            className={`grid-toggle-btn ${cols === 4 ? 'active' : ''}`}
            onClick={() => setCols(4)}
          >
            ⊞ 4 cột
          </button>
          <button
            type="button"
            className={`grid-toggle-btn ${cols === 2 ? 'active' : ''}`}
            onClick={() => setCols(2)}
          >
            ⊟ 2 cột
          </button>
        </div>
      </div>

      {/* HeroCarouselBanner */}
      <section className="hero-banner" data-name="HeroCarouselBanner">
        <div className="hero-image-wrap">
          <img src={currentSlide.image} alt={currentSlide.titleLine1} />
        </div>
        <div className="hero-gradient-overlay" />

        <div className="hero-content">
          <span className="hero-badge">{currentSlide.badge}</span>
          <h1 className="hero-title">
            {currentSlide.titleLine1}
            <br />
            {currentSlide.titleLine2}
          </h1>
          <p className="hero-subtitle">{currentSlide.subtitle}</p>
          <button type="button" className="hero-cta" onClick={handleHeroCta}>
            {currentSlide.ctaText}
          </button>
        </div>

        <button
          type="button"
          className="hero-arrow prev"
          aria-label="Slide trước"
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
          aria-label="Slide tiếp theo"
          onClick={() => setSlideIdx((prev) => (prev + 1) % HERO_SLIDES.length)}
        >
          ›
        </button>

        <div className="hero-dots" aria-label="Chọn slide">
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
                <img src={cat.image} alt={cat.name} />
              </div>
              <span className="subcategory-label">{cat.name}</span>
            </button>
          );
        })}
      </section>

      {/* FilterSortBar */}
      <div className="filter-sort-bar" data-name="FilterSortBar">
        {(activeTab || selectedCategory || flashOnly || searchQuery) && (
          <div className="filter-chip-active">
            <span>
              Đang lọc:{' '}
              {[
                activeTab === 'non-khan'
                  ? 'Nón & Khăn'
                  : activeTab === 'day-nit-dong-ho'
                    ? 'Dây Nịt & Đồng Hồ'
                    : null,
                selectedCategory,
                flashOnly ? 'Flash Sale' : null,
                searchQuery ? `"${searchQuery}"` : null,
              ]
                .filter(Boolean)
                .join(' • ')}
            </span>
            <button
              type="button"
              aria-label="Xóa bộ lọc"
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
          ⇅ &nbsp;Sắp xếp theo
        </button>
        <button
          type="button"
          className={`outline-btn ${showFilterMenu ? 'active' : ''}`}
          onClick={() => {
            setShowFilterMenu((p) => !p);
            setShowSortMenu(false);
          }}
        >
          ▽ &nbsp;Bộ lọc
        </button>

        {showSortMenu && (
          <div className="dropdown-panel" role="menu">
            {[
              { id: 'featured', label: 'Nổi bật nhất' },
              { id: 'price-asc', label: 'Giá: Thấp đến Cao' },
              { id: 'price-desc', label: 'Giá: Cao đến Thấp' },
              { id: 'rating', label: 'Đánh giá cao nhất' },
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
              {flashOnly ? '✓ ' : ''}Chỉ hiện FLASH SALE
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
                {c.name}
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
          const activeColorName =
            product.colors[activeColorIdx]?.name ?? product.colors[0]?.name;

          return (
            <article key={product.id} className="product-card">
              <div className="product-media">
                <Link to={`/product/${product.id}`}>
                  <img src={product.image} alt={product.name} />
                </Link>
                <button
                  type="button"
                  className={`quick-add-btn ${product.isFlashSale ? 'has-promo' : ''}`}
                  aria-label={`Thêm nhanh ${product.name}`}
                  onClick={() => addToCart(product, activeColorName, product.sizes[0], 1)}
                >
                  +
                </button>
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
                      aria-label={`Màu ${c.name}`}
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
            Không tìm thấy sản phẩm phù hợp.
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
            Xem tất cả phụ kiện
          </button>
        </div>
      )}

      {/* Pagination */}
      <nav className="pagination" aria-label="Phân trang">
        <button
          type="button"
          className="page-btn"
          aria-label="Trang trước"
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
          aria-label="Trang sau"
          onClick={() => setActivePage((p) => Math.min(totalPages, p + 1))}
        >
          ›
        </button>
      </nav>

      {/* CategorySEODescription */}
      <section className="seo-section" data-name="CategorySEODescription">
        <h2 className="seo-title">Phụ Kiện Thời Trang Gen Z</h2>
        <p className="seo-desc">
          Khám phá bộ sưu tập phụ kiện streetwear trẻ trung dành cho độ tuổi 18–25:
          Dây nịt Y2K khóa kim loại, Nón lưỡi trai washed cá tính, Khăn choàng len
          caro, Đồng hồ thể thao matte black và Găng tay tech-knit
          {seoExpanded
            ? '. Tất cả sản phẩm tại VELO được tuyển chọn kỹ về chất liệu, form dáng chuẩn streetwear và hỗ trợ đổi trả miễn phí trong 30 ngày cùng ưu đãi Freeship cho đơn từ 499K.'
            : '...'}
        </p>
        <button
          type="button"
          className="seo-more-btn"
          onClick={() => setSeoExpanded((p) => !p)}
        >
          {seoExpanded ? 'Thu gọn' : 'Xem thêm'}
        </button>
      </section>
    </main>
  );
};
