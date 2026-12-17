import React, { useEffect, useState } from 'react';
import type { User } from 'firebase/auth';
import type { UserData, UserProfile } from '../hooks/useAuth';
import { fetchUserOrders } from '../services/storeService';
import type { OrderRecord } from '../types/store';

interface AccountModalProps {
  isOpen: boolean;
  user: User | null;
  userProfile: UserProfile | null;
  localOrders: OrderRecord[];
  loading: boolean;
  error: string | null;
  onClose: () => void;
  onLogin: (email: string, password: string) => Promise<boolean>;
  onRegister: (userData: UserData, password: string) => Promise<boolean>;
  onLogout: () => Promise<void>;
  onClearError: () => void;
}

export const AccountModal: React.FC<AccountModalProps> = ({
  isOpen,
  user,
  userProfile,
  localOrders,
  loading,
  error,
  onClose,
  onLogin,
  onRegister,
  onLogout,
  onClearError,
}) => {
  const [mode, setMode] = useState<'login' | 'register'>('login');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [firstName, setFirstName] = useState('');
  const [lastName, setLastName] = useState('');
  const [username, setUsername] = useState('');
  const [age, setAge] = useState('22');
  const [localValidationError, setLocalValidationError] = useState('');
  const [remoteOrders, setRemoteOrders] = useState<OrderRecord[]>([]);

  useEffect(() => {
    if (!isOpen || !user) return;
    let cancelled = false;
    fetchUserOrders(user.uid).then((orders) => {
      if (!cancelled) {
        setRemoteOrders(orders);
      }
    });
    return () => {
      cancelled = true;
    };
  }, [isOpen, user]);

  if (!isOpen) return null;

  const switchMode = (nextMode: 'login' | 'register') => {
    setMode(nextMode);
    setLocalValidationError('');
    onClearError();
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLocalValidationError('');

    if (mode === 'login') {
      const ok = await onLogin(email.trim(), password);
      if (ok) {
        setPassword('');
      }
      return;
    }

    if (password.length < 6) {
      setLocalValidationError('הסיסמה חייבת להכיל לפחות 6 תווים.');
      return;
    }
    if (password !== confirmPassword) {
      setLocalValidationError('הסיסמאות אינן תואמות.');
      return;
    }

    const ok = await onRegister(
      {
        firstName: firstName.trim(),
        lastName: lastName.trim(),
        age: age.trim() || '22',
        username: username.trim() || email.split('@')[0],
        email: email.trim(),
      },
      password
    );
    if (ok) {
      setPassword('');
      setConfirmPassword('');
    }
  };

  const combinedOrders = [...remoteOrders];
  for (const ord of localOrders) {
    if (!combinedOrders.some((r) => r.id === ord.id)) {
      combinedOrders.push(ord);
    }
  }

  const displayName =
    [userProfile?.firstName, userProfile?.lastName].filter(Boolean).join(' ') ||
    userProfile?.username ||
    user?.email ||
    'חברת מועדון';

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4"
      role="dialog"
      aria-modal="true"
      aria-label="אזור אישי"
    >
      <div
        className="fixed inset-0 bg-charcoal-brown/40 backdrop-blur-[2px]"
        onClick={onClose}
      />

      <div className="relative z-10 w-full max-w-md rounded-xl bg-surface border border-outline-variant shadow-2xl overflow-hidden max-h-[90vh] flex flex-col">
        <div className="px-6 py-4 border-b border-outline-variant flex items-center justify-between bg-surface-container-low">
          <div className="flex items-center gap-2">
            <span className="material-symbols-outlined text-title-lg text-on-surface">person</span>
            <h2 className="font-headline text-headline-md text-on-surface">אזור אישי</h2>
          </div>
          <button
            type="button"
            aria-label="סגירה"
            onClick={onClose}
            className="w-9 h-9 rounded-full hover:bg-surface-container flex items-center justify-center text-on-surface cursor-pointer"
          >
            <span className="material-symbols-outlined text-title-lg">close</span>
          </button>
        </div>

        <div className="p-6 overflow-y-auto">
          {user ? (
            <div className="flex flex-col gap-5">
              <div className="rounded-lg bg-primary-container border border-soft-blush p-4 flex items-center justify-between">
                <div>
                  <p className="font-label text-label-md text-on-surface-variant">מחוברת כעת</p>
                  <p className="font-title text-title-lg text-on-surface">{displayName}</p>
                  <p className="font-body text-body-md text-on-surface-variant">{user.email}</p>
                </div>
                <button
                  type="button"
                  onClick={onLogout}
                  className="rounded-full bg-surface border border-outline-variant px-4 py-2 font-label text-label-md text-on-surface hover:border-secondary transition-colors cursor-pointer"
                >
                  התנתקות
                </button>
              </div>

              <div className="flex flex-col gap-3">
                <h3 className="font-title text-title-md text-on-surface">הזמנות אחרונות</h3>
                {combinedOrders.length === 0 ? (
                  <p className="font-body text-body-md text-on-surface-variant rounded-lg bg-surface-container-low border border-outline-variant p-4">
                    עדיין לא ביצעת הזמנות. הפריטים שתזמיני יופיעו כאן.
                  </p>
                ) : (
                  <ul className="flex flex-col gap-2.5">
                    {combinedOrders.map((order) => (
                      <li
                        key={order.id}
                        className="rounded-lg bg-surface-container-low border border-outline-variant p-3.5 flex items-center justify-between"
                      >
                        <div>
                          <p className="font-label text-label-lg text-on-surface">
                            הזמנה #{order.id}
                          </p>
                          <p className="font-body text-label-md text-on-surface-variant">
                            {order.items.length} פריטים · {order.status}
                          </p>
                        </div>
                        <span className="font-title text-title-md text-on-surface tabular-nums">
                          ₪{order.total}
                        </span>
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            </div>
          ) : (
            <div className="flex flex-col gap-5">
              {/* Tabs */}
              <div className="grid grid-cols-2 rounded-full bg-surface-container p-1 border border-outline-variant">
                <button
                  type="button"
                  onClick={() => switchMode('login')}
                  className={`rounded-full py-2 font-label text-label-lg transition-colors cursor-pointer ${
                    mode === 'login'
                      ? 'bg-primary text-on-primary'
                      : 'text-on-surface-variant hover:text-on-surface'
                  }`}
                >
                  התחברות
                </button>
                <button
                  type="button"
                  onClick={() => switchMode('register')}
                  className={`rounded-full py-2 font-label text-label-lg transition-colors cursor-pointer ${
                    mode === 'register'
                      ? 'bg-primary text-on-primary'
                      : 'text-on-surface-variant hover:text-on-surface'
                  }`}
                >
                  הרשמה למועדון
                </button>
              </div>

              {(error || localValidationError) && (
                <div className="rounded-md bg-error/10 border border-error/30 px-4 py-2.5 font-body text-body-md text-error">
                  {localValidationError || error}
                </div>
              )}

              <form onSubmit={handleSubmit} className="flex flex-col gap-3.5">
                {mode === 'register' && (
                  <>
                    <div className="grid grid-cols-2 gap-3">
                      <div className="flex flex-col gap-1">
                        <label htmlFor="auth-first" className="font-label text-label-md">
                          שם פרטי
                        </label>
                        <input
                          id="auth-first"
                          type="text"
                          required
                          value={firstName}
                          onChange={(e) => setFirstName(e.target.value)}
                          className="rounded-md bg-surface-container-low border border-outline-variant px-3 py-2 font-body text-body-md focus:border-secondary focus:outline-none"
                        />
                      </div>
                      <div className="flex flex-col gap-1">
                        <label htmlFor="auth-last" className="font-label text-label-md">
                          שם משפחה
                        </label>
                        <input
                          id="auth-last"
                          type="text"
                          required
                          value={lastName}
                          onChange={(e) => setLastName(e.target.value)}
                          className="rounded-md bg-surface-container-low border border-outline-variant px-3 py-2 font-body text-body-md focus:border-secondary focus:outline-none"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-2 gap-3">
                      <div className="flex flex-col gap-1">
                        <label htmlFor="auth-username" className="font-label text-label-md">
                          שם משתמשת
                        </label>
                        <input
                          id="auth-username"
                          type="text"
                          required
                          value={username}
                          onChange={(e) => setUsername(e.target.value)}
                          className="rounded-md bg-surface-container-low border border-outline-variant px-3 py-2 font-body text-body-md focus:border-secondary focus:outline-none"
                        />
                      </div>
                      <div className="flex flex-col gap-1">
                        <label htmlFor="auth-age" className="font-label text-label-md">
                          גיל
                        </label>
                        <input
                          id="auth-age"
                          type="number"
                          min={12}
                          max={120}
                          required
                          value={age}
                          onChange={(e) => setAge(e.target.value)}
                          className="rounded-md bg-surface-container-low border border-outline-variant px-3 py-2 font-body text-body-md focus:border-secondary focus:outline-none"
                        />
                      </div>
                    </div>
                  </>
                )}

                <div className="flex flex-col gap-1">
                  <label htmlFor="auth-email" className="font-label text-label-md">
                    כתובת אימייל
                  </label>
                  <input
                    id="auth-email"
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@example.com"
                    className="rounded-md bg-surface-container-low border border-outline-variant px-3 py-2.5 font-body text-body-md focus:border-secondary focus:outline-none"
                  />
                </div>

                <div className="flex flex-col gap-1">
                  <label htmlFor="auth-password" className="font-label text-label-md">
                    סיסמה
                  </label>
                  <input
                    id="auth-password"
                    type="password"
                    required
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="לפחות 6 תווים"
                    className="rounded-md bg-surface-container-low border border-outline-variant px-3 py-2.5 font-body text-body-md focus:border-secondary focus:outline-none"
                  />
                </div>

                {mode === 'register' && (
                  <div className="flex flex-col gap-1">
                    <label htmlFor="auth-confirm" className="font-label text-label-md">
                      אימות סיסמה
                    </label>
                    <input
                      id="auth-confirm"
                      type="password"
                      required
                      value={confirmPassword}
                      onChange={(e) => setConfirmPassword(e.target.value)}
                      className="rounded-md bg-surface-container-low border border-outline-variant px-3 py-2.5 font-body text-body-md focus:border-secondary focus:outline-none"
                    />
                  </div>
                )}

                <button
                  type="submit"
                  disabled={loading}
                  className="mt-2 h-12 rounded-full bg-secondary text-on-secondary font-label text-label-lg hover:bg-tertiary transition-colors cursor-pointer disabled:opacity-60"
                >
                  {loading
                    ? 'מתחבר...'
                    : mode === 'login'
                      ? 'התחברות'
                      : 'יצירת חשבון'}
                </button>
              </form>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
