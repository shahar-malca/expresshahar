import React, { useState } from 'react';
import { ProductCard } from '../components/ProductCard';
import type { CategoryId, Product } from '../types/store';

interface ProductPageProps {
  product: Product;
  allProducts: Product[];
  wishlist: string[];
  onNavigateHome: (category?: CategoryId) => void;
  onOpenProduct: (productId: string) => void;
  onAddToCart: (product: Product, options?: { color?: string; size?: string }) => void;
  onToggleWishlist: (productId: string) => void;
  onOpenSizeGuide: () => void;
}

export const ProductPage: React.FC<ProductPageProps> = ({
  product,
  allProducts,
  wishlist,
  onNavigateHome,
  onOpenProduct,
  onAddToCart,
  onToggleWishlist,
  onOpenSizeGuide,
}) => {
  const [selectedImageIdx, setSelectedImageIdx] = useState(0);
  const [selectedColor, setSelectedColor] = useState(product.colors[0]?.name ?? 'ורוד פסטל');
  const [selectedSize, setSelectedSize] = useState(
    product.sizes.includes('S') ? 'S' : product.sizes[0] ?? 'ONE SIZE'
  );
  const [addedFeedback, setAddedFeedback] = useState(false);

  const activeImage = product.images[selectedImageIdx] ?? product.images[0];
  const isWishlisted = wishlist.includes(product.id);

  const relatedProducts = allProducts
    .filter((item) => item.id !== product.id)
    .slice(0, 4);

  const handleAdd = () => {
    onAddToCart(product, { color: selectedColor, size: selectedSize });
    setAddedFeedback(true);
    setTimeout(() => setAddedFeedback(false), 1200);
  };

  return (
    <main className="flex-1">
      {/* Breadcrumb Navigation */}
      <div className="max-w-[1440px] mx-auto px-page-margin pt-gutter-xl pb-gutter-lg">
        <nav aria-label="Breadcrumb">
          <ol className="flex flex-wrap items-center gap-2 font-body text-body-md text-on-surface-variant">
            <li className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => onNavigateHome('all')}
                className="hover:text-on-surface transition-colors duration-state-change cursor-pointer bg-transparent border-0 p-0"
              >
                דף בית
              </button>
              <span aria-hidden="true" className="text-outline">
                /
              </span>
            </li>
            <li className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => onNavigateHome(product.category)}
                className="hover:text-on-surface transition-colors duration-state-change cursor-pointer bg-transparent border-0 p-0"
              >
                {product.categoryLabel}
              </button>
              <span aria-hidden="true" className="text-outline">
                /
              </span>
            </li>
            <li aria-current="page" className="text-on-surface">
              {product.name}
            </li>
          </ol>
        </nav>
      </div>

      {/* Split 2-Column Product Layout (RTL) */}
      <section className="max-w-[1440px] mx-auto px-page-margin pb-section">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-start">
          {/* Right Column in RTL (Visuals: Main Gallery + Thumbnails) */}
          <div className="lg:col-span-7 grid grid-cols-12 gap-gutter-md">
            {/* Vertical Thumbnail Strip */}
            <div className="col-span-3 sm:col-span-2 flex flex-col gap-gutter-md">
              {product.images.map((img, idx) => {
                const isSelected = idx === selectedImageIdx;
                return (
                  <button
                    key={img.url + idx}
                    type="button"
                    onClick={() => setSelectedImageIdx(idx)}
                    aria-label={img.label}
                    className={`aspect-[3/4] w-full rounded-md overflow-hidden bg-surface-container transition-colors duration-state-change cursor-pointer p-0 ${
                      isSelected
                        ? 'border-2 border-secondary'
                        : 'border border-outline-variant hover:border-soft-blush'
                    }`}
                  >
                    <img src={img.url} alt={img.alt} className="w-full h-full object-cover" />
                  </button>
                );
              })}
            </div>

            {/* Main Product Image */}
            <div className="col-span-9 sm:col-span-10 aspect-[3/4] rounded-xl bg-surface-container overflow-hidden border border-outline-variant">
              <img
                src={activeImage?.url}
                alt={activeImage?.alt ?? product.name}
                className="w-full h-full object-cover"
              />
            </div>
          </div>

          {/* Left Column in RTL (Details & Purchase) */}
          <div className="lg:col-span-5 flex flex-col gap-gutter-lg pt-gutter-sm">
            <div className="flex flex-col gap-gutter-sm">
              <div className="flex flex-wrap items-center justify-between gap-gutter-md">
                <span className="font-label text-label-md text-tertiary">{product.edition}</span>
                <div className="flex items-center gap-1.5">
                  <div
                    className="flex items-center text-tertiary"
                    aria-label={`דירוג ${product.rating} מתוך 5`}
                  >
                    {Array.from({ length: 5 }).map((_, starIdx) => (
                      <span
                        key={starIdx}
                        className="material-symbols-outlined text-title-md"
                        style={{ fontVariationSettings: "'FILL' 1" }}
                        aria-hidden="true"
                      >
                        star
                      </span>
                    ))}
                  </div>
                  <span className="font-label text-label-md text-on-surface tabular-nums">
                    {product.rating} / 5
                  </span>
                  <span className="font-body text-body-md text-on-surface-variant">
                    ({product.reviewCount} ביקורות)
                  </span>
                </div>
              </div>

              <h1 className="font-headline text-headline-md md:text-headline-lg text-on-surface">
                {product.name}
              </h1>
              <div className="flex items-baseline gap-3">
                <p className="font-headline text-headline-md text-on-surface tabular-nums">
                  ₪{product.price}
                </p>
                {product.originalPrice && (
                  <p className="font-body text-body-lg text-outline line-through tabular-nums">
                    ₪{product.originalPrice}
                  </p>
                )}
              </div>
            </div>

            <p className="font-body text-body-lg text-on-surface-variant text-pretty">
              {product.description}
            </p>

            {/* Color Selector Swatches */}
            <div className="flex flex-col gap-gutter-sm">
              <div className="flex items-center gap-2">
                <span className="font-label text-label-lg text-on-surface">צבע:</span>
                <span className="font-body text-body-md text-on-surface-variant">
                  {selectedColor}
                </span>
              </div>
              <div className="flex items-center gap-gutter-md">
                {product.colors.map((color) => {
                  const isActive = selectedColor === color.name;
                  return (
                    <button
                      key={color.name}
                      type="button"
                      aria-label={color.name}
                      onClick={() => setSelectedColor(color.name)}
                      style={{ backgroundColor: color.hex }}
                      className={`w-9 h-9 rounded-full transition-transform duration-state-change hover:scale-105 cursor-pointer ${
                        isActive
                          ? 'border-2 border-secondary ring-2 ring-surface ring-offset-2 ring-offset-secondary'
                          : 'border border-outline'
                      }`}
                    />
                  );
                })}
              </div>
            </div>

            {/* Size Selector Pills */}
            <div className="flex flex-col gap-gutter-sm">
              <div className="flex items-center justify-between">
                <span className="font-label text-label-lg text-on-surface">מידה</span>
                <button
                  type="button"
                  onClick={onOpenSizeGuide}
                  className="font-label text-label-md text-on-surface-variant underline underline-offset-4 hover:text-on-surface transition-colors duration-state-change cursor-pointer bg-transparent border-0 p-0"
                >
                  מדריך מידות
                </button>
              </div>
              <div className="grid grid-cols-5 gap-gutter-sm">
                {product.sizes.map((size) => {
                  const isSelected = selectedSize === size;
                  return (
                    <button
                      key={size}
                      type="button"
                      onClick={() => setSelectedSize(size)}
                      className={`rounded-full py-2.5 font-label text-label-lg border transition-colors duration-state-change cursor-pointer ${
                        isSelected
                          ? 'border-secondary bg-primary text-on-primary'
                          : 'border-outline-variant bg-surface-container-low text-on-surface hover:border-secondary'
                      }`}
                    >
                      {size}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Primary Purchase Action + Secondary Wishlist */}
            <div className="flex items-center gap-gutter-md pt-gutter-xs">
              <button
                type="button"
                onClick={handleAdd}
                className="flex-1 h-14 inline-flex items-center justify-center gap-2 rounded-full bg-secondary text-on-secondary px-8 font-label text-label-lg transition-colors duration-state-change ease-state-change hover:bg-tertiary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-secondary focus-visible:ring-offset-2 focus-visible:ring-offset-surface cursor-pointer"
              >
                <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                  shopping_bag
                </span>
                <span>{addedFeedback ? 'נוסף לסל ✓' : 'הוספה לסל'}</span>
              </button>

              <button
                type="button"
                aria-label={isWishlisted ? 'הסרה מהמועדפים' : 'הוספה למועדפים'}
                onClick={() => onToggleWishlist(product.id)}
                className={`inline-flex items-center justify-center w-14 h-14 rounded-full border border-outline-variant text-on-surface transition-colors duration-state-change ease-state-change hover:bg-primary-container hover:border-soft-blush cursor-pointer ${
                  isWishlisted ? 'bg-primary' : 'bg-surface-container-low'
                }`}
              >
                <span
                  className="material-symbols-outlined text-title-lg"
                  style={{ fontVariationSettings: isWishlisted ? "'FILL' 1" : "'FILL' 0" }}
                  aria-hidden="true"
                >
                  favorite
                </span>
              </button>
            </div>

            {/* Expandable Accordion Sections */}
            <div className="border-t border-outline-variant pt-2">
              <details className="group border-b border-outline-variant py-4" open>
                <summary className="flex items-center justify-between cursor-pointer list-none font-title text-title-md text-on-surface hover:text-tertiary transition-colors duration-state-change">
                  <span>פרטי המוצר והבד</span>
                  <span
                    className="material-symbols-outlined text-title-lg text-on-surface-variant transition-transform duration-state-change group-open:rotate-180"
                    aria-hidden="true"
                  >
                    expand_more
                  </span>
                </summary>
                <div className="pt-3 text-on-surface-variant">
                  <p className="font-body text-body-md text-pretty">{product.fabricDetails}</p>
                </div>
              </details>

              <details className="group border-b border-outline-variant py-4">
                <summary className="flex items-center justify-between cursor-pointer list-none font-title text-title-md text-on-surface hover:text-tertiary transition-colors duration-state-change">
                  <span>משלוחים והחזרות</span>
                  <span
                    className="material-symbols-outlined text-title-lg text-on-surface-variant transition-transform duration-state-change group-open:rotate-180"
                    aria-hidden="true"
                  >
                    expand_more
                  </span>
                </summary>
                <div className="pt-3 text-on-surface-variant">
                  <p className="font-body text-body-md text-pretty">{product.shippingDetails}</p>
                </div>
              </details>
            </div>
          </div>
        </div>
      </section>

      {/* Below the fold: You May Also Like (מוצרים שיתאימו לך) */}
      <section className="max-w-[1440px] mx-auto px-page-margin pb-section">
        <div className="flex items-center justify-between mb-gutter-xl">
          <h2 className="font-headline text-headline-md md:text-headline-lg text-on-surface">
            מוצרים שיתאימו לך
          </h2>
          <button
            type="button"
            onClick={() => onNavigateHome('all')}
            className="font-label text-label-lg text-on-surface-variant hover:text-on-surface transition-colors duration-state-change cursor-pointer bg-transparent border-0 p-0"
          >
            לכל הקולקציה
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-gutter-lg items-stretch">
          {relatedProducts.map((related) => (
            <ProductCard
              key={related.id}
              product={related}
              isWishlisted={wishlist.includes(related.id)}
              onOpenProduct={onOpenProduct}
              onAddToCart={(p) => onAddToCart(p)}
              onToggleWishlist={onToggleWishlist}
            />
          ))}
        </div>
      </section>
    </main>
  );
};
