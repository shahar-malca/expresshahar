import React, { useState } from 'react';
import { subscribeNewsletter } from '../services/storeService';
import type { CategoryId } from '../types/store';

interface FooterProps {
  onSelectCategory: (category: CategoryId) => void;
  onOpenSizeGuide: () => void;
}

export const Footer: React.FC<FooterProps> = ({ onSelectCategory, onOpenSizeGuide }) => {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  const handleNewsletterSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim() || submitting) return;
    setSubmitting(true);
    await subscribeNewsletter(email);
    setSubmitting(false);
    setSubscribed(true);
    setEmail('');
  };

  return (
    <>
      {/* Brand Promise Strip */}
      <section id="brand-promise" className="bg-primary-container border-y border-soft-blush">
        <div className="max-w-[1440px] mx-auto px-page-margin py-gutter-xl grid grid-cols-1 md:grid-cols-3 gap-gutter-lg">
          <div className="flex items-center justify-center gap-gutter-md">
            <span
              className="material-symbols-outlined text-headline-md text-on-primary-container"
              aria-hidden="true"
            >
              local_shipping
            </span>
            <span className="font-title text-title-md text-on-primary-container">
              משלוח חינם מעל ₪299
            </span>
          </div>
          <div className="flex items-center justify-center gap-gutter-md">
            <span
              className="material-symbols-outlined text-headline-md text-on-primary-container"
              aria-hidden="true"
            >
              autorenew
            </span>
            <span className="font-title text-title-md text-on-primary-container">
              החזרות קלות
            </span>
          </div>
          <div className="flex items-center justify-center gap-gutter-md">
            <span
              className="material-symbols-outlined text-headline-md text-on-primary-container"
              aria-hidden="true"
            >
              verified_user
            </span>
            <span className="font-title text-title-md text-on-primary-container">
              תשלום מאובטח
            </span>
          </div>
        </div>
      </section>

      {/* Minimalist Footer */}
      <footer className="bg-surface-container-low">
        <div className="max-w-[1440px] mx-auto px-page-margin py-section grid grid-cols-1 md:grid-cols-12 gap-gutter-xl">
          <div className="md:col-span-5 flex flex-col gap-gutter-md">
            <span className="font-brand text-brand-logo text-on-surface">expresshahar</span>
            <p className="font-body text-body-md text-on-surface-variant max-w-sm text-pretty">
              הישארי מעודכנת בהשקות קולקציה חדשות, פריטים במהדורה מוגבלת והטבות בלעדיות לחברות המועדון.
            </p>
            <form
              onSubmit={handleNewsletterSubmit}
              className="flex flex-wrap items-center gap-gutter-sm max-w-sm pt-1"
            >
              <input
                type="email"
                required
                value={email}
                onChange={(e) => {
                  setEmail(e.target.value);
                  if (subscribed) setSubscribed(false);
                }}
                placeholder="הכתובת שלך למייל..."
                aria-label="כתובת אימייל לניוזלטר"
                className="flex-1 min-w-[180px] rounded-full bg-surface border border-outline-variant px-4 py-2.5 font-body text-body-md text-on-surface placeholder:text-on-surface-variant focus:border-secondary focus:outline-none"
              />
              <button
                type="submit"
                disabled={submitting}
                className="rounded-full bg-primary text-on-primary px-6 py-2.5 font-label text-label-lg hover:bg-primary-hover transition-colors duration-state-change cursor-pointer disabled:opacity-60"
              >
                <span>{subscribed ? 'נרשמת בהצלחה' : submitting ? 'שולח...' : 'הצטרפות'}</span>
              </button>
            </form>
          </div>

          <div className="md:col-span-2 flex flex-col gap-gutter-sm items-start">
            <h3 className="font-title text-title-md text-on-surface mb-1">קולקציות</h3>
            <button
              type="button"
              onClick={() => onSelectCategory('dresses')}
              className="font-body text-body-md text-on-surface-variant hover:text-on-surface cursor-pointer bg-transparent border-0 p-0"
            >
              שמלות
            </button>
            <button
              type="button"
              onClick={() => onSelectCategory('shirts')}
              className="font-body text-body-md text-on-surface-variant hover:text-on-surface cursor-pointer bg-transparent border-0 p-0"
            >
              חולצות
            </button>
            <button
              type="button"
              onClick={() => onSelectCategory('suits')}
              className="font-body text-body-md text-on-surface-variant hover:text-on-surface cursor-pointer bg-transparent border-0 p-0"
            >
              חליפות
            </button>
            <button
              type="button"
              onClick={() => onSelectCategory('accessories')}
              className="font-body text-body-md text-on-surface-variant hover:text-on-surface cursor-pointer bg-transparent border-0 p-0"
            >
              אקססוריז
            </button>
          </div>

          <div className="md:col-span-2 flex flex-col gap-gutter-sm items-start">
            <h3 className="font-title text-title-md text-on-surface mb-1">שירות לקוחות</h3>
            <a
              href="#brand-promise"
              className="font-body text-body-md text-on-surface-variant hover:text-on-surface"
            >
              משלוחים והחזרות
            </a>
            <button
              type="button"
              onClick={onOpenSizeGuide}
              className="font-body text-body-md text-on-surface-variant hover:text-on-surface cursor-pointer bg-transparent border-0 p-0"
            >
              מדריך מידות
            </button>
            <a
              href="#brand-promise"
              className="font-body text-body-md text-on-surface-variant hover:text-on-surface"
            >
              שאלות נפוצות
            </a>
            <a
              href="mailto:hello@expresshahar.com"
              className="font-body text-body-md text-on-surface-variant hover:text-on-surface"
            >
              יצירת קשר
            </a>
          </div>

          <div className="md:col-span-3 flex flex-col gap-gutter-sm">
            <h3 className="font-title text-title-md text-on-surface mb-1">עקבי אחרינו</h3>
            <div className="flex items-center gap-gutter-sm pt-1">
              <a
                href="#instagram"
                aria-label="אינסטגרם"
                onClick={(e) => e.preventDefault()}
                className="w-10 h-10 rounded-full bg-surface border border-outline-variant flex items-center justify-center text-on-surface hover:bg-primary transition-colors duration-state-change"
              >
                <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                  photo_camera
                </span>
              </a>
              <a
                href="#facebook"
                aria-label="קהילה"
                onClick={(e) => e.preventDefault()}
                className="w-10 h-10 rounded-full bg-surface border border-outline-variant flex items-center justify-center text-on-surface hover:bg-primary transition-colors duration-state-change"
              >
                <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                  share
                </span>
              </a>
              <a
                href="mailto:hello@expresshahar.com"
                aria-label="דוא״ל"
                className="w-10 h-10 rounded-full bg-surface border border-outline-variant flex items-center justify-center text-on-surface hover:bg-primary transition-colors duration-state-change"
              >
                <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                  mail
                </span>
              </a>
            </div>
          </div>
        </div>
        <div className="border-t border-outline-variant">
          <div className="max-w-[1440px] mx-auto px-page-margin py-gutter-md flex flex-col sm:flex-row items-center justify-between gap-2 font-body text-body-md text-on-surface-variant">
            <span>© 2026 expresshahar. כל הזכויות שמורות.</span>
            <span>תנאי שימוש ומדיניות פרטיות</span>
          </div>
        </div>
      </footer>
    </>
  );
};
