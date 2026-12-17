import React, { useState } from 'react';
import type { User } from 'firebase/auth';
import type { CategoryId } from '../types/store';

interface HeaderProps {
  currentPage: 'home' | 'product';
  activeCategory: CategoryId;
  cartCount: number;
  searchQuery: string;
  user: User | null;
  onNavigateHome: (category?: CategoryId, sectionId?: string) => void;
  onNavigateFeaturedProduct: () => void;
  onSearchChange: (value: string) => void;
  onOpenAccount: () => void;
  onOpenCart: () => void;
}

export const Header: React.FC<HeaderProps> = ({
  currentPage,
  activeCategory,
  cartCount,
  searchQuery,
  user,
  onNavigateHome,
  onNavigateFeaturedProduct,
  onSearchChange,
  onOpenAccount,
  onOpenCart,
}) => {
  const [searchOpen, setSearchOpen] = useState(false);
  const [mobileNavOpen, setMobileNavOpen] = useState(false);

  const navLinkClass = (isActive: boolean) =>
    isActive
      ? 'font-label text-label-lg text-on-surface border-b-2 border-secondary pb-1 transition-colors duration-state-change'
      : 'font-label text-label-lg text-on-surface-variant hover:text-on-surface transition-colors duration-state-change';

  return (
    <header className="sticky top-0 z-40 bg-surface/95 backdrop-blur-sm border-b border-outline-variant">
      <div className="max-w-[1440px] mx-auto px-page-margin h-20 flex items-center justify-between gap-gutter-lg">
        {/* Brand Logo (Right in RTL) */}
        <div className="flex items-center gap-gutter-sm">
          <button
            type="button"
            aria-label="תפריט ניווט"
            onClick={() => setMobileNavOpen((prev) => !prev)}
            className="md:hidden inline-flex items-center justify-center w-10 h-10 rounded-full text-on-surface hover:bg-surface-container transition-colors duration-state-change"
          >
            <span className="material-symbols-outlined text-title-lg" aria-hidden="true">
              {mobileNavOpen ? 'close' : 'menu'}
            </span>
          </button>

          <button
            type="button"
            onClick={() => onNavigateHome('all')}
            className="font-brand text-brand-logo text-on-surface tracking-tight hover:text-tertiary transition-colors duration-state-change cursor-pointer bg-transparent border-0 p-0"
          >
            <span>expresshahar</span>
          </button>
        </div>

        {/* Primary Navigation Links (Center) */}
        <nav aria-label="ניווט ראשי" className="hidden md:flex items-center gap-gutter-xl">
          <button
            type="button"
            onClick={() => onNavigateHome('all')}
            className={`${navLinkClass(currentPage === 'home' && activeCategory === 'all')} cursor-pointer bg-transparent border-0 px-0`}
          >
            דף בית
          </button>
          <button
            type="button"
            onClick={() => onNavigateHome('all', 'new-collection')}
            className={`${navLinkClass(false)} cursor-pointer bg-transparent border-0 px-0`}
          >
            קולקציה חדשה
          </button>
          <button
            type="button"
            onClick={() => {
              if (currentPage === 'home') {
                onNavigateHome('dresses', 'bestsellers');
              } else {
                onNavigateFeaturedProduct();
              }
            }}
            className={`${navLinkClass(
              currentPage === 'product' || activeCategory === 'dresses'
            )} cursor-pointer bg-transparent border-0 px-0`}
          >
            שמלות
          </button>
          <button
            type="button"
            onClick={() => onNavigateHome('shirts', 'bestsellers')}
            className={`${navLinkClass(activeCategory === 'shirts')} cursor-pointer bg-transparent border-0 px-0`}
          >
            חולצות
          </button>
          <button
            type="button"
            onClick={() => onNavigateHome('sale', 'bestsellers')}
            className={`${navLinkClass(activeCategory === 'sale')} cursor-pointer bg-transparent border-0 px-0`}
          >
            מבצעים
          </button>
          <button
            type="button"
            onClick={() => onNavigateHome(activeCategory, 'brand-promise')}
            className={`${navLinkClass(false)} cursor-pointer bg-transparent border-0 px-0`}
          >
            אודות
          </button>
        </nav>

        {/* Utility Icons (Left in RTL) */}
        <div className="flex items-center gap-gutter-sm">
          <button
            type="button"
            aria-label="חיפוש באתר"
            onClick={() => setSearchOpen((prev) => !prev)}
            className={`inline-flex items-center justify-center w-10 h-10 rounded-full transition-colors duration-state-change cursor-pointer ${
              searchOpen
                ? 'bg-primary text-on-primary'
                : 'text-on-surface hover:bg-surface-container'
            }`}
          >
            <span className="material-symbols-outlined text-title-lg" aria-hidden="true">
              search
            </span>
          </button>

          <button
            type="button"
            aria-label="אזור אישי"
            onClick={onOpenAccount}
            className="relative inline-flex items-center justify-center w-10 h-10 rounded-full text-on-surface hover:bg-surface-container transition-colors duration-state-change cursor-pointer"
          >
            <span className="material-symbols-outlined text-title-lg" aria-hidden="true">
              person
            </span>
            {user && (
              <span
                title={`מחוברת: ${user.email ?? ''}`}
                className="absolute bottom-1 right-1 w-2.5 h-2.5 rounded-full bg-emerald-600 ring-2 ring-surface"
              />
            )}
          </button>

          <button
            type="button"
            aria-label="סל קניות"
            onClick={onOpenCart}
            className="relative inline-flex items-center justify-center w-10 h-10 rounded-full text-on-surface hover:bg-surface-container transition-colors duration-state-change cursor-pointer"
          >
            <span className="material-symbols-outlined text-title-lg" aria-hidden="true">
              shopping_bag
            </span>
            {cartCount > 0 && (
              <span
                id="cart-badge"
                className="absolute -top-0.5 -left-0.5 min-w-4 h-4 px-1 rounded-full bg-primary text-on-primary font-label text-label-sm flex items-center justify-center tabular-nums"
              >
                {cartCount}
              </span>
            )}
          </button>
        </div>
      </div>

      {/* Expandable Search Bar */}
      {searchOpen && (
        <div className="border-t border-outline-variant bg-surface-container-low">
          <div className="max-w-[1440px] mx-auto px-page-margin py-3 flex items-center gap-3">
            <span className="material-symbols-outlined text-on-surface-variant" aria-hidden="true">
              search
            </span>
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => {
                onSearchChange(e.target.value);
                if (currentPage !== 'home') {
                  onNavigateHome('all', 'bestsellers');
                }
              }}
              placeholder="חפשי שמלה, חולצה, סאטן, פשתן..."
              className="flex-1 bg-transparent border-0 text-body-md text-on-surface placeholder:text-on-surface-variant focus:ring-0 focus:outline-none"
              autoFocus
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => onSearchChange('')}
                className="font-label text-label-md text-on-surface-variant hover:text-on-surface cursor-pointer"
              >
                נקה
              </button>
            )}
            <button
              type="button"
              aria-label="סגירת חיפוש"
              onClick={() => setSearchOpen(false)}
              className="inline-flex items-center justify-center w-8 h-8 rounded-full hover:bg-surface-container text-on-surface-variant cursor-pointer"
            >
              <span className="material-symbols-outlined text-title-md">close</span>
            </button>
          </div>
        </div>
      )}

      {/* Mobile Navigation Drawer */}
      {mobileNavOpen && (
        <nav
          aria-label="ניווט מובייל"
          className="md:hidden border-t border-outline-variant bg-surface-container-low px-page-margin py-4 flex flex-col gap-3"
        >
          <button
            type="button"
            onClick={() => {
              onNavigateHome('all');
              setMobileNavOpen(false);
            }}
            className="text-right font-label text-label-lg text-on-surface py-1"
          >
            דף בית
          </button>
          <button
            type="button"
            onClick={() => {
              onNavigateHome('all', 'new-collection');
              setMobileNavOpen(false);
            }}
            className="text-right font-label text-label-lg text-on-surface-variant py-1"
          >
            קולקציה חדשה
          </button>
          <button
            type="button"
            onClick={() => {
              onNavigateHome('dresses', 'bestsellers');
              setMobileNavOpen(false);
            }}
            className="text-right font-label text-label-lg text-on-surface-variant py-1"
          >
            שמלות
          </button>
          <button
            type="button"
            onClick={() => {
              onNavigateHome('shirts', 'bestsellers');
              setMobileNavOpen(false);
            }}
            className="text-right font-label text-label-lg text-on-surface-variant py-1"
          >
            חולצות
          </button>
          <button
            type="button"
            onClick={() => {
              onNavigateHome('sale', 'bestsellers');
              setMobileNavOpen(false);
            }}
            className="text-right font-label text-label-lg text-on-surface-variant py-1"
          >
            מבצעים
          </button>
          <button
            type="button"
            onClick={() => {
              onNavigateHome(activeCategory, 'brand-promise');
              setMobileNavOpen(false);
            }}
            className="text-right font-label text-label-lg text-on-surface-variant py-1"
          >
            אודות
          </button>
        </nav>
      )}
    </header>
  );
};
