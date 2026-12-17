import React, { useState } from 'react';
import type { User } from 'firebase/auth';
import type { UserProfile } from '../hooks/useAuth';
import { submitOrder } from '../services/storeService';
import type { CartItem, OrderRecord } from '../types/store';

interface CartDrawerProps {
  isOpen: boolean;
  items: CartItem[];
  user: User | null;
  userProfile: UserProfile | null;
  onClose: () => void;
  onUpdateQuantity: (index: number, delta: number) => void;
  onRemoveItem: (index: number) => void;
  onClearCart: () => void;
  onOrderCreated: (order: OrderRecord) => void;
}

const FREE_SHIPPING_THRESHOLD = 299;
const STANDARD_SHIPPING = 29;

export const CartDrawer: React.FC<CartDrawerProps> = ({
  isOpen,
  items,
  user,
  userProfile,
  onClose,
  onUpdateQuantity,
  onRemoveItem,
  onClearCart,
  onOrderCreated,
}) => {
  const [checkoutMode, setCheckoutMode] = useState(false);
  const [customerName, setCustomerName] = useState('');
  const [customerEmail, setCustomerEmail] = useState('');
  const [customerPhone, setCustomerPhone] = useState('');
  const [shippingAddress, setShippingAddress] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [completedOrder, setCompletedOrder] = useState<OrderRecord | null>(null);

  if (!isOpen) return null;

  const subtotal = items.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const qualifiesFreeShipping = subtotal >= FREE_SHIPPING_THRESHOLD || subtotal === 0;
  const shippingCost = qualifiesFreeShipping ? 0 : STANDARD_SHIPPING;
  const total = subtotal + shippingCost;
  const remainingForFreeShipping = Math.max(0, FREE_SHIPPING_THRESHOLD - subtotal);
  const progressPercent = Math.min(100, Math.round((subtotal / FREE_SHIPPING_THRESHOLD) * 100));

  const defaultName =
    customerName ||
    [userProfile?.firstName, userProfile?.lastName].filter(Boolean).join(' ') ||
    '';
  const defaultEmail = customerEmail || userProfile?.email || user?.email || '';

  const handlePlaceOrder = async (e: React.FormEvent) => {
    e.preventDefault();
    if (items.length === 0 || submitting) return;

    setSubmitting(true);
    const { order } = await submitOrder({
      userId: user?.uid,
      customerName: defaultName.trim(),
      customerEmail: defaultEmail.trim(),
      customerPhone: customerPhone.trim(),
      shippingAddress: shippingAddress.trim(),
      items,
      subtotal,
      shippingCost,
      total,
    });
    setSubmitting(false);
    setCompletedOrder(order);
    onOrderCreated(order);
    onClearCart();
    setCheckoutMode(false);
  };

  const resetAndClose = () => {
    setCompletedOrder(null);
    setCheckoutMode(false);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex justify-end" role="dialog" aria-modal="true" aria-label="סל קניות">
      <div
        className="fixed inset-0 bg-charcoal-brown/40 backdrop-blur-[2px]"
        onClick={resetAndClose}
      />

      <aside className="relative z-10 w-full max-w-md bg-surface h-full flex flex-col border-r border-outline-variant shadow-2xl">
        {/* Header */}
        <div className="px-6 py-5 border-b border-outline-variant flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="material-symbols-outlined text-title-lg text-on-surface">
              shopping_bag
            </span>
            <h2 className="font-headline text-headline-md text-on-surface">סל הקניות</h2>
          </div>
          <button
            type="button"
            aria-label="סגירת סל הקניות"
            onClick={resetAndClose}
            className="w-9 h-9 rounded-full hover:bg-surface-container flex items-center justify-center text-on-surface cursor-pointer"
          >
            <span className="material-symbols-outlined text-title-lg">close</span>
          </button>
        </div>

        {/* Free Shipping Progress */}
        {!completedOrder && items.length > 0 && (
          <div className="px-6 py-3 bg-primary-container border-b border-soft-blush">
            <p className="font-body text-body-md text-on-primary-container mb-2">
              {qualifiesFreeShipping ? (
                <span>איזה כיף! ההזמנה שלך זכאית למשלוח חינם עד הבית ✓</span>
              ) : (
                <span>
                  הוסיפי עוד <strong>₪{remainingForFreeShipping}</strong> לקבלת משלוח חינם
                </span>
              )}
            </p>
            <div className="w-full h-1.5 rounded-full bg-surface overflow-hidden">
              <div
                className="h-full bg-secondary transition-all duration-300"
                style={{ width: `${progressPercent}%` }}
              />
            </div>
          </div>
        )}

        {/* Body */}
        <div className="flex-1 overflow-y-auto px-6 py-5">
          {completedOrder ? (
            <div className="py-10 flex flex-col items-center text-center gap-4">
              <div className="w-16 h-16 rounded-full bg-primary-container border border-soft-blush flex items-center justify-center text-secondary">
                <span className="material-symbols-outlined text-3xl">check_circle</span>
              </div>
              <h3 className="font-headline text-headline-md text-on-surface">
                ההזמנה התקבלה בהצלחה!
              </h3>
              <p className="font-body text-body-md text-on-surface-variant">
                מספר הזמנה: <strong className="text-on-surface">{completedOrder.id}</strong>
              </p>
              <p className="font-body text-body-md text-on-surface-variant max-w-xs">
                אישור הזמנה נשמר במערכת עבור {completedOrder.customerName}. סה״כ לתשלום: ₪
                {completedOrder.total}.
              </p>
              <button
                type="button"
                onClick={resetAndClose}
                className="mt-2 rounded-full bg-secondary text-on-secondary px-8 py-3 font-label text-label-lg hover:bg-tertiary transition-colors cursor-pointer"
              >
                המשך קניות
              </button>
            </div>
          ) : items.length === 0 ? (
            <div className="py-16 flex flex-col items-center text-center gap-3">
              <span className="material-symbols-outlined text-5xl text-outline">
                shopping_bag
              </span>
              <h3 className="font-title text-title-lg text-on-surface">הסל שלך ריק כרגע</h3>
              <p className="font-body text-body-md text-on-surface-variant max-w-xs">
                גלי את הקולקציה החדשה והוסיפי פריטים שאהבת לסל.
              </p>
              <button
                type="button"
                onClick={resetAndClose}
                className="mt-2 rounded-full bg-primary text-on-primary px-6 py-2.5 font-label text-label-lg hover:bg-primary-hover transition-colors cursor-pointer"
              >
                חזרה לחנות
              </button>
            </div>
          ) : checkoutMode ? (
            <form id="checkout-form" onSubmit={handlePlaceOrder} className="flex flex-col gap-4">
              <button
                type="button"
                onClick={() => setCheckoutMode(false)}
                className="self-start inline-flex items-center gap-1 font-label text-label-md text-on-surface-variant hover:text-on-surface cursor-pointer bg-transparent border-0 p-0"
              >
                <span className="material-symbols-outlined text-title-md">arrow_forward</span>
                <span>חזרה לפריטים בסל</span>
              </button>

              <h3 className="font-title text-title-lg text-on-surface">פרטי משלוח</h3>

              <div className="flex flex-col gap-1.5">
                <label htmlFor="checkout-name" className="font-label text-label-md text-on-surface">
                  שם מלא
                </label>
                <input
                  id="checkout-name"
                  type="text"
                  required
                  value={defaultName}
                  onChange={(e) => setCustomerName(e.target.value)}
                  placeholder="ישראל ישראלי"
                  className="rounded-md bg-surface-container-low border border-outline-variant px-3.5 py-2.5 font-body text-body-md text-on-surface focus:border-secondary focus:outline-none"
                />
              </div>

              <div className="flex flex-col gap-1.5">
                <label htmlFor="checkout-email" className="font-label text-label-md text-on-surface">
                  אימייל
                </label>
                <input
                  id="checkout-email"
                  type="email"
                  required
                  value={defaultEmail}
                  onChange={(e) => setCustomerEmail(e.target.value)}
                  placeholder="name@example.com"
                  className="rounded-md bg-surface-container-low border border-outline-variant px-3.5 py-2.5 font-body text-body-md text-on-surface focus:border-secondary focus:outline-none"
                />
              </div>

              <div className="flex flex-col gap-1.5">
                <label htmlFor="checkout-phone" className="font-label text-label-md text-on-surface">
                  טלפון
                </label>
                <input
                  id="checkout-phone"
                  type="tel"
                  required
                  value={customerPhone}
                  onChange={(e) => setCustomerPhone(e.target.value)}
                  placeholder="050-0000000"
                  className="rounded-md bg-surface-container-low border border-outline-variant px-3.5 py-2.5 font-body text-body-md text-on-surface focus:border-secondary focus:outline-none"
                />
              </div>

              <div className="flex flex-col gap-1.5">
                <label htmlFor="checkout-address" className="font-label text-label-md text-on-surface">
                  כתובת למשלוח (עיר, רחוב, דירה)
                </label>
                <textarea
                  id="checkout-address"
                  required
                  rows={2}
                  value={shippingAddress}
                  onChange={(e) => setShippingAddress(e.target.value)}
                  placeholder="תל אביב, דיזנגוף 100, דירה 4"
                  className="rounded-md bg-surface-container-low border border-outline-variant px-3.5 py-2.5 font-body text-body-md text-on-surface focus:border-secondary focus:outline-none resize-none"
                />
              </div>
            </form>
          ) : (
            <ul className="flex flex-col gap-4">
              {items.map((item, idx) => (
                <li
                  key={`${item.productId}-${item.color}-${item.size}`}
                  className="flex gap-3.5 pb-4 border-b border-outline-variant last:border-b-0"
                >
                  <img
                    src={item.image}
                    alt={item.name}
                    className="w-20 h-26 object-cover rounded-md bg-surface-container border border-outline-variant shrink-0"
                  />
                  <div className="flex-1 flex flex-col justify-between">
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <h4 className="font-title text-title-md text-on-surface">{item.name}</h4>
                        <p className="font-body text-label-md text-on-surface-variant">
                          צבע: {item.color} · מידה: {item.size}
                        </p>
                      </div>
                      <button
                        type="button"
                        aria-label="הסרת פריט"
                        onClick={() => onRemoveItem(idx)}
                        className="text-outline hover:text-error transition-colors cursor-pointer bg-transparent border-0 p-1"
                      >
                        <span className="material-symbols-outlined text-title-md">delete</span>
                      </button>
                    </div>

                    <div className="flex items-center justify-between pt-2">
                      <div className="inline-flex items-center rounded-full border border-outline-variant bg-surface-container-low">
                        <button
                          type="button"
                          aria-label="הפחתת כמות"
                          onClick={() => onUpdateQuantity(idx, -1)}
                          className="w-8 h-8 flex items-center justify-center text-on-surface hover:bg-surface-container rounded-r-full cursor-pointer"
                        >
                          -
                        </button>
                        <span className="px-2.5 font-label text-label-md tabular-nums">
                          {item.quantity}
                        </span>
                        <button
                          type="button"
                          aria-label="הוספת כמות"
                          onClick={() => onUpdateQuantity(idx, 1)}
                          className="w-8 h-8 flex items-center justify-center text-on-surface hover:bg-surface-container rounded-l-full cursor-pointer"
                        >
                          +
                        </button>
                      </div>

                      <span className="font-title text-title-md text-on-surface tabular-nums">
                        ₪{item.price * item.quantity}
                      </span>
                    </div>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>

        {/* Footer Totals */}
        {!completedOrder && items.length > 0 && (
          <div className="px-6 py-5 border-t border-outline-variant bg-surface-container-low flex flex-col gap-3">
            <div className="flex items-center justify-between font-body text-body-md text-on-surface-variant">
              <span>סכום ביניים</span>
              <span className="tabular-nums">₪{subtotal}</span>
            </div>
            <div className="flex items-center justify-between font-body text-body-md text-on-surface-variant">
              <span>משלוח</span>
              <span className="tabular-nums">
                {shippingCost === 0 ? 'חינם' : `₪${shippingCost}`}
              </span>
            </div>
            <div className="flex items-center justify-between font-title text-title-lg text-on-surface pt-2 border-t border-outline-variant">
              <span>סה״כ</span>
              <span className="tabular-nums">₪{total}</span>
            </div>

            {checkoutMode ? (
              <button
                type="submit"
                form="checkout-form"
                disabled={submitting}
                className="w-full h-12 rounded-full bg-secondary text-on-secondary font-label text-label-lg hover:bg-tertiary transition-colors cursor-pointer disabled:opacity-60"
              >
                {submitting ? 'שולח הזמנה...' : `אישור והשלמת הזמנה (₪${total})`}
              </button>
            ) : (
              <button
                type="button"
                onClick={() => setCheckoutMode(true)}
                className="w-full h-12 rounded-full bg-secondary text-on-secondary font-label text-label-lg hover:bg-tertiary transition-colors cursor-pointer"
              >
                המשך לתשלום ומשלוח
              </button>
            )}
          </div>
        )}
      </aside>
    </div>
  );
};
