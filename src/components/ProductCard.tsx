import React, { useState } from 'react';
import type { Product } from '../types/store';

interface ProductCardProps {
  product: Product;
  isWishlisted: boolean;
  onOpenProduct: (productId: string) => void;
  onAddToCart: (product: Product) => void;
  onToggleWishlist: (productId: string) => void;
}

export const ProductCard: React.FC<ProductCardProps> = ({
  product,
  isWishlisted,
  onOpenProduct,
  onAddToCart,
  onToggleWishlist,
}) => {
  const [justAdded, setJustAdded] = useState(false);

  const handleQuickAdd = (e: React.MouseEvent) => {
    e.stopPropagation();
    onAddToCart(product);
    setJustAdded(true);
    setTimeout(() => setJustAdded(false), 1200);
  };

  return (
    <article className="group h-full rounded-lg bg-surface-container-low border border-outline-variant overflow-hidden transition-colors duration-surface-enter ease-surface-enter hover:border-soft-blush flex flex-col">
      <div className="relative aspect-[3/4] w-full bg-surface-container overflow-hidden">
        <button
          type="button"
          onClick={() => onOpenProduct(product.id)}
          className="block w-full h-full p-0 border-0 bg-transparent cursor-pointer"
          aria-label={`צפייה במוצר ${product.name}`}
        >
          <img
            src={product.images[0]?.url}
            alt={product.name}
            className="w-full h-full object-cover transition-transform duration-surface-enter group-hover:scale-105"
          />
        </button>

        {product.isOnSale && product.originalPrice && (
          <span className="absolute top-3 right-3 z-10 rounded-full bg-primary-container text-on-primary-container border border-soft-blush px-2.5 py-0.5 font-label text-label-sm">
            מבצע
          </span>
        )}

        <button
          type="button"
          aria-label={isWishlisted ? 'הסרה מהמועדפים' : 'הוספה למועדפים'}
          onClick={(e) => {
            e.stopPropagation();
            onToggleWishlist(product.id);
          }}
          className={`absolute top-3 left-3 z-10 w-9 h-9 rounded-full text-on-surface flex items-center justify-center border border-outline-variant transition-colors duration-state-change hover:bg-primary cursor-pointer ${
            isWishlisted ? 'bg-primary' : 'bg-surface-container-low'
          }`}
        >
          <span
            className="material-symbols-outlined text-title-md"
            style={{ fontVariationSettings: isWishlisted ? "'FILL' 1" : "'FILL' 0" }}
            aria-hidden="true"
          >
            favorite
          </span>
        </button>

        <div className="absolute inset-x-3 bottom-3 opacity-100 md:opacity-0 md:group-hover:opacity-100 transition-opacity duration-surface-enter">
          <button
            type="button"
            onClick={handleQuickAdd}
            className="w-full rounded-full bg-primary text-on-primary py-2.5 px-4 font-label text-label-lg transition-colors duration-state-change hover:bg-primary-hover cursor-pointer shadow-sm"
          >
            <span>{justAdded ? 'נוסף לסל ✓' : 'הוספה לסל'}</span>
          </button>
        </div>
      </div>

      <div className="p-4 flex-1 flex flex-col justify-between gap-1">
        <button
          type="button"
          onClick={() => onOpenProduct(product.id)}
          className="text-right font-title text-title-md text-on-surface hover:text-tertiary transition-colors duration-state-change cursor-pointer bg-transparent border-0 p-0"
        >
          {product.name}
        </button>
        <div className="flex items-center gap-2">
          <p className="font-body text-body-md text-on-surface-variant tabular-nums">
            ₪{product.price}
          </p>
          {product.originalPrice && (
            <p className="font-body text-label-md text-outline line-through tabular-nums">
              ₪{product.originalPrice}
            </p>
          )}
        </div>
      </div>
    </article>
  );
};
