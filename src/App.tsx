import { useEffect, useMemo, useState } from 'react';
import { AccountModal } from './components/AccountModal';
import { CartDrawer } from './components/CartDrawer';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { SizeGuideModal } from './components/SizeGuideModal';
import { CATEGORIES, INITIAL_PRODUCTS } from './data/products';
import { useAuth } from './hooks/useAuth';
import { HomePage } from './pages/HomePage';
import { ProductPage } from './pages/ProductPage';
import {
  fetchStoreCategories,
  fetchStoreProducts,
  fetchUserStoreState,
  syncUserStoreState,
} from './services/storeService';
import type { CartItem, CategoryId, CategoryInfo, OrderRecord, Product } from './types/store';

const CART_STORAGE_KEY = 'expresshahar_cart_v1';
const WISHLIST_STORAGE_KEY = 'expresshahar_wishlist_v1';
const ORDERS_STORAGE_KEY = 'expresshahar_orders_v1';

function readStorage<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(key);
    return raw ? (JSON.parse(raw) as T) : fallback;
  } catch {
    return fallback;
  }
}

function parseHashRoute(): { page: 'home' | 'product'; productId?: string } {
  const hash = window.location.hash.replace(/^#\/?/, '');
  if (hash.startsWith('product/')) {
    const productId = decodeURIComponent(hash.slice('product/'.length));
    if (productId) {
      return { page: 'product', productId };
    }
  }
  return { page: 'home' };
}

export function App() {
  const [categories, setCategories] = useState<CategoryInfo[]>(CATEGORIES);
  const [products, setProducts] = useState<Product[]>(INITIAL_PRODUCTS);
  const [route, setRoute] = useState<{ page: 'home' | 'product'; productId?: string }>(
    parseHashRoute
  );
  const [activeCategory, setActiveCategory] = useState<CategoryId>('all');
  const [searchQuery, setSearchQuery] = useState('');

  const [cart, setCart] = useState<CartItem[]>(() => readStorage<CartItem[]>(CART_STORAGE_KEY, []));
  const [wishlist, setWishlist] = useState<string[]>(() =>
    readStorage<string[]>(WISHLIST_STORAGE_KEY, [])
  );
  const [localOrders, setLocalOrders] = useState<OrderRecord[]>(() =>
    readStorage<OrderRecord[]>(ORDERS_STORAGE_KEY, [])
  );

  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isAccountOpen, setIsAccountOpen] = useState(false);
  const [isSizeGuideOpen, setIsSizeGuideOpen] = useState(false);

  const {
    user,
    userProfile,
    registerUser,
    loginUser,
    logoutUser,
    clearError,
    loading: authLoading,
    error: authError,
  } = useAuth();

  // Listen to browser hash navigation
  useEffect(() => {
    const handleHashChange = () => {
      setRoute(parseHashRoute());
      window.scrollTo({ top: 0, behavior: 'smooth' });
    };
    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  // Load categories & products from Firestore on mount (auto-seeds if empty)
  useEffect(() => {
    let cancelled = false;
    Promise.all([fetchStoreCategories(), fetchStoreProducts()]).then(
      ([catResult, prodResult]) => {
        if (!cancelled) {
          setCategories(catResult.categories);
          setProducts(prodResult.products);
        }
      }
    );
    return () => {
      cancelled = true;
    };
  }, []);

  // Sync signed-in user's saved cart/wishlist from Firestore
  const userId = user?.uid;
  useEffect(() => {
    if (!userId) return;
    let cancelled = false;
    fetchUserStoreState(userId).then((saved) => {
      if (cancelled || !saved) return;
      if (saved.cart && saved.cart.length > 0) {
        setCart((prev) => (prev.length === 0 ? saved.cart! : prev));
      }
      if (saved.wishlist && saved.wishlist.length > 0) {
        setWishlist((prev) => (prev.length === 0 ? saved.wishlist! : prev));
      }
    });
    return () => {
      cancelled = true;
    };
  }, [userId]);

  // Persist cart & wishlist to localStorage and Firestore
  useEffect(() => {
    try {
      localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(cart));
    } catch {
      // Ignore storage quota errors
    }
    if (user) {
      syncUserStoreState(user.uid, { cart });
    }
  }, [cart, user]);

  useEffect(() => {
    try {
      localStorage.setItem(WISHLIST_STORAGE_KEY, JSON.stringify(wishlist));
    } catch {
      // Ignore storage quota errors
    }
    if (user) {
      syncUserStoreState(user.uid, { wishlist });
    }
  }, [wishlist, user]);

  useEffect(() => {
    try {
      localStorage.setItem(ORDERS_STORAGE_KEY, JSON.stringify(localOrders));
    } catch {
      // Ignore storage quota errors
    }
  }, [localOrders]);

  const activeProduct = useMemo(() => {
    if (route.page !== 'product') return products[0];
    return (
      products.find((p) => p.id === route.productId || p.slug === route.productId) ??
      products[0]
    );
  }, [products, route]);

  useEffect(() => {
    if (route.page === 'product' && activeProduct) {
      document.title = `expresshahar — ${activeProduct.name}`;
    } else {
      document.title = 'expresshahar — דף בית | אופנת בוטיק';
    }
  }, [route.page, activeProduct]);

  const navigateHome = (category: CategoryId = 'all', sectionId?: string) => {
    setActiveCategory(category);
    if (route.page !== 'home') {
      window.location.hash = '/';
      setRoute({ page: 'home' });
    }
    if (sectionId) {
      setTimeout(() => {
        document.getElementById(sectionId)?.scrollIntoView({ behavior: 'smooth' });
      }, 60);
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const openProduct = (productId: string) => {
    window.location.hash = `/product/${encodeURIComponent(productId)}`;
    setRoute({ page: 'product', productId });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleAddToCart = (
    product: Product,
    options?: { color?: string; size?: string }
  ) => {
    const color = options?.color ?? product.colors[0]?.name ?? 'סטנדרטי';
    const size =
      options?.size ?? (product.sizes.includes('S') ? 'S' : product.sizes[0] ?? 'ONE SIZE');

    setCart((prev) => {
      const existingIdx = prev.findIndex(
        (item) =>
          item.productId === product.id && item.color === color && item.size === size
      );
      if (existingIdx >= 0) {
        return prev.map((item, idx) =>
          idx === existingIdx ? { ...item, quantity: item.quantity + 1 } : item
        );
      }
      return [
        ...prev,
        {
          productId: product.id,
          name: product.name,
          price: product.price,
          image: product.images[0]?.url ?? '',
          color,
          size,
          quantity: 1,
        },
      ];
    });
  };

  const handleUpdateCartQuantity = (index: number, delta: number) => {
    setCart((prev) =>
      prev
        .map((item, idx) =>
          idx === index ? { ...item, quantity: item.quantity + delta } : item
        )
        .filter((item) => item.quantity > 0)
    );
  };

  const handleRemoveCartItem = (index: number) => {
    setCart((prev) => prev.filter((_, idx) => idx !== index));
  };

  const handleToggleWishlist = (productId: string) => {
    setWishlist((prev) =>
      prev.includes(productId)
        ? prev.filter((id) => id !== productId)
        : [...prev, productId]
    );
  };

  const totalCartItems = cart.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <div className="min-h-screen flex flex-col bg-surface text-on-surface">
      <Header
        currentPage={route.page}
        activeCategory={activeCategory}
        cartCount={totalCartItems}
        searchQuery={searchQuery}
        user={user}
        onNavigateHome={navigateHome}
        onNavigateFeaturedProduct={() => openProduct('satin-pink-dress')}
        onSearchChange={setSearchQuery}
        onOpenAccount={() => setIsAccountOpen(true)}
        onOpenCart={() => setIsCartOpen(true)}
      />

      {route.page === 'home' ? (
        <HomePage
          categories={categories}
          products={products}
          activeCategory={activeCategory}
          searchQuery={searchQuery}
          wishlist={wishlist}
          onSelectCategory={setActiveCategory}
          onOpenProduct={openProduct}
          onAddToCart={(product) => handleAddToCart(product)}
          onToggleWishlist={handleToggleWishlist}
          onClearFilters={() => {
            setActiveCategory('all');
            setSearchQuery('');
          }}
        />
      ) : (
        <ProductPage
          key={activeProduct.id}
          product={activeProduct}
          allProducts={products}
          wishlist={wishlist}
          onNavigateHome={(category = 'all') => navigateHome(category, 'bestsellers')}
          onOpenProduct={openProduct}
          onAddToCart={handleAddToCart}
          onToggleWishlist={handleToggleWishlist}
          onOpenSizeGuide={() => setIsSizeGuideOpen(true)}
        />
      )}

      <Footer
        onSelectCategory={(category) => navigateHome(category, 'bestsellers')}
        onOpenSizeGuide={() => setIsSizeGuideOpen(true)}
      />

      <CartDrawer
        isOpen={isCartOpen}
        items={cart}
        user={user}
        userProfile={userProfile}
        onClose={() => setIsCartOpen(false)}
        onUpdateQuantity={handleUpdateCartQuantity}
        onRemoveItem={handleRemoveCartItem}
        onClearCart={() => setCart([])}
        onOrderCreated={(order) => setLocalOrders((prev) => [order, ...prev])}
      />

      <AccountModal
        isOpen={isAccountOpen}
        user={user}
        userProfile={userProfile}
        localOrders={localOrders}
        loading={authLoading}
        error={authError}
        onClose={() => setIsAccountOpen(false)}
        onLogin={loginUser}
        onRegister={registerUser}
        onLogout={logoutUser}
        onClearError={clearError}
      />

      <SizeGuideModal
        isOpen={isSizeGuideOpen}
        onClose={() => setIsSizeGuideOpen(false)}
      />
    </div>
  );
}

export default App;
