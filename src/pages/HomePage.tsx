import React from 'react';
import { HERO_IMAGE } from '../data/products';
import { ProductCard } from '../components/ProductCard';
import type { CategoryId, CategoryInfo, Product } from '../types/store';

interface HomePageProps {
  categories: CategoryInfo[];
  products: Product[];
  activeCategory: CategoryId;
  searchQuery: string;
  wishlist: string[];
  onSelectCategory: (category: CategoryId) => void;
  onOpenProduct: (productId: string) => void;
  onAddToCart: (product: Product) => void;
  onToggleWishlist: (productId: string) => void;
  onClearFilters: () => void;
}

const CATEGORY_TITLES: Record<CategoryId, string> = {
  all: 'הנמכרים ביותר',
  dresses: 'שמלות',
  shirts: 'חולצות וטופים',
  suits: 'חליפות פשתן',
  accessories: 'אקססוריז ותכשיטים',
  sale: 'פריטים במבצע',
};

export const HomePage: React.FC<HomePageProps> = ({
  categories,
  products,
  activeCategory,
  searchQuery,
  wishlist,
  onSelectCategory,
  onOpenProduct,
  onAddToCart,
  onToggleWishlist,
  onClearFilters,
}) => {
  const normalizedQuery = searchQuery.trim().toLowerCase();

  const filteredProducts = products.filter((product) => {
    const matchesSearch =
      !normalizedQuery ||
      product.name.toLowerCase().includes(normalizedQuery) ||
      product.categoryLabel.toLowerCase().includes(normalizedQuery) ||
      product.description.toLowerCase().includes(normalizedQuery);

    if (!matchesSearch) return false;

    if (activeCategory === 'all') {
      return normalizedQuery ? true : Boolean(product.isBestseller);
    }
    if (activeCategory === 'sale') {
      return Boolean(product.isOnSale);
    }
    return product.category === activeCategory;
  });

  const sectionHeading = normalizedQuery
    ? `תוצאות חיפוש עבור "${searchQuery.trim()}"`
    : CATEGORY_TITLES[activeCategory];

  return (
    <main className="flex-1">
      {/* Hero Banner */}
      <section
        id="new-collection"
        className="max-w-[1440px] mx-auto px-page-margin pt-gutter-xl pb-section"
      >
        <div className="relative overflow-hidden rounded-xl bg-surface-container min-h-[460px] md:min-h-[540px] flex items-center">
          <img
            src={HERO_IMAGE}
            alt="דוגמנית בקולקציית הקיץ של expresshahar בגווני ורוד פסטל ושמנת"
            className="absolute inset-0 w-full h-full object-cover object-center"
          />
          {/* Soft RTL editorial scrim for crisp text contrast */}
          <div className="absolute inset-0 bg-gradient-to-l from-surface/95 via-surface/75 to-transparent" />

          <div className="relative z-10 max-w-xl p-8 sm:p-12 md:p-16 flex flex-col items-start gap-gutter-md">
            <span className="inline-flex items-center rounded-full bg-primary-container text-on-primary-container px-4 py-1.5 font-label text-label-md border border-soft-blush">
              קולקציה חדשה
            </span>
            <h1 className="font-display text-display-lg-mobile md:text-display-lg text-on-surface text-balance">
              הקיץ כבר כאן
            </h1>
            <p className="font-body text-body-lg text-on-surface-variant text-pretty max-w-md">
              בדים נשפכים, גזרות נשיות מדויקות ופלטת צבעים רכה של ורוד פסטל ושמנת — הקולקציה החדשה מחכה לך.
            </p>
            <div className="pt-gutter-sm">
              <button
                type="button"
                onClick={() => onOpenProduct('satin-pink-dress')}
                className="inline-flex items-center justify-center gap-2 rounded-full bg-primary text-on-primary px-8 py-3.5 font-label text-label-lg transition-colors duration-state-change ease-state-change hover:bg-primary-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-secondary focus-visible:ring-offset-2 focus-visible:ring-offset-surface cursor-pointer"
              >
                <span>לרכישה עכשיו</span>
                <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                  arrow_back
                </span>
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Categories Section */}
      <section className="max-w-[1440px] mx-auto px-page-margin pb-section">
        <div className="flex items-center justify-between mb-gutter-xl">
          <h2 className="font-headline text-headline-md md:text-headline-lg text-on-surface">
            קנייה לפי קטגוריה
          </h2>
          <button
            type="button"
            onClick={() => {
              onSelectCategory('all');
              document.getElementById('bestsellers')?.scrollIntoView({ behavior: 'smooth' });
            }}
            className="font-label text-label-lg text-on-surface-variant hover:text-on-surface transition-colors duration-state-change cursor-pointer bg-transparent border-0 p-0"
          >
            לכל הקולקציות
          </button>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-gutter-md md:gap-gutter-lg items-stretch">
          {categories.map((category) => {
            const isActive = activeCategory === category.id;
            return (
              <button
                key={category.id}
                type="button"
                onClick={() => {
                  onSelectCategory(isActive ? 'all' : category.id);
                  document.getElementById('bestsellers')?.scrollIntoView({ behavior: 'smooth' });
                }}
                className={`group h-full rounded-lg border p-gutter-md md:p-gutter-lg flex flex-col items-center gap-gutter-md text-center transition-colors duration-state-change cursor-pointer ${
                  isActive
                    ? 'border-secondary bg-primary-container'
                    : 'bg-surface-container-low border-outline-variant hover:border-soft-blush hover:bg-primary-container'
                }`}
              >
                <div className="w-28 h-28 sm:w-36 sm:h-36 md:w-40 md:h-40 rounded-full bg-surface-container overflow-hidden">
                  <img
                    src={category.image}
                    alt={category.imageAlt}
                    className="w-full h-full object-cover transition-transform duration-surface-enter group-hover:scale-105"
                  />
                </div>
                <header className="flex flex-col gap-1">
                  <h3 className="font-title text-title-lg text-on-surface">{category.title}</h3>
                  <p className="font-body text-body-md text-on-surface-variant">
                    {category.subtitle}
                  </p>
                </header>
              </button>
            );
          })}
        </div>
      </section>

      {/* Featured Products Grid (הנמכרים ביותר) */}
      <section id="bestsellers" className="max-w-[1440px] mx-auto px-page-margin pb-section">
        <div className="flex flex-wrap items-center justify-between gap-4 mb-gutter-xl">
          <div className="flex items-center gap-3">
            <h2 className="font-headline text-headline-md md:text-headline-lg text-on-surface">
              {sectionHeading}
            </h2>
            {(activeCategory !== 'all' || normalizedQuery) && (
              <button
                type="button"
                onClick={onClearFilters}
                className="rounded-full border border-outline-variant bg-surface-container-low px-3.5 py-1 font-label text-label-md text-on-surface-variant hover:border-secondary hover:text-on-surface transition-colors cursor-pointer"
              >
                הצג הכל ✕
              </button>
            )}
          </div>

          <button
            type="button"
            onClick={() => onOpenProduct('satin-pink-dress')}
            className="font-label text-label-lg text-on-surface-variant hover:text-on-surface transition-colors duration-state-change cursor-pointer bg-transparent border-0 p-0"
          >
            לכל הפריטים
          </button>
        </div>

        {filteredProducts.length === 0 ? (
          <div className="rounded-xl bg-surface-container-low border border-outline-variant p-12 text-center flex flex-col items-center gap-3">
            <span className="material-symbols-outlined text-4xl text-outline">search_off</span>
            <p className="font-title text-title-md text-on-surface">
              לא נמצאו פריטים תואמים לחיפוש שלך
            </p>
            <button
              type="button"
              onClick={onClearFilters}
              className="rounded-full bg-primary text-on-primary px-6 py-2.5 font-label text-label-lg hover:bg-primary-hover transition-colors cursor-pointer"
            >
              חזרה לכל הקולקציה
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-gutter-lg items-stretch">
            {filteredProducts.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                isWishlisted={wishlist.includes(product.id)}
                onOpenProduct={onOpenProduct}
                onAddToCart={onAddToCart}
                onToggleWishlist={onToggleWishlist}
              />
            ))}
          </div>
        )}
      </section>
    </main>
  );
};
