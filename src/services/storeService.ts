import {
  addDoc,
  collection,
  doc,
  getDoc,
  getDocs,
  limit,
  orderBy,
  query,
  serverTimestamp,
  setDoc,
  where,
} from 'firebase/firestore';
import { db } from '../firebase';
import { CATEGORIES, INITIAL_PRODUCTS } from '../data/products';
import type { CartItem, CategoryInfo, OrderRecord, Product } from '../types/store';

const CATEGORIES_COLLECTION = 'categories';
const PRODUCTS_COLLECTION = 'products';
const ORDERS_COLLECTION = 'orders';
const NEWSLETTER_COLLECTION = 'newsletter_subscribers';

/**
 * Loads categories from Firestore `categories` collection.
 * Seeds them automatically if the collection is empty and rules permit writes.
 */
export async function fetchStoreCategories(): Promise<{
  categories: CategoryInfo[];
  source: 'firestore' | 'fallback';
}> {
  try {
    const snap = await getDocs(collection(db, CATEGORIES_COLLECTION));
    if (snap.empty) {
      const seeded = await seedCategoriesToFirestore();
      if (seeded.ok) {
        return { categories: CATEGORIES, source: 'firestore' };
      }
      return { categories: CATEGORIES, source: 'fallback' };
    }

    const remoteCategories: CategoryInfo[] = [];
    snap.forEach((docSnap) => {
      const data = docSnap.data() as Partial<CategoryInfo>;
      if (data.title && data.image) {
        remoteCategories.push({
          id: (data.id || docSnap.id) as CategoryInfo['id'],
          title: data.title,
          subtitle: data.subtitle ?? '',
          image: data.image,
          imageAlt: data.imageAlt ?? data.title,
          order: typeof data.order === 'number' ? data.order : 99,
        });
      }
    });

    if (remoteCategories.length === 0) {
      return { categories: CATEGORIES, source: 'fallback' };
    }

    remoteCategories.sort((a, b) => (a.order ?? 99) - (b.order ?? 99));
    return { categories: remoteCategories, source: 'firestore' };
  } catch {
    return { categories: CATEGORIES, source: 'fallback' };
  }
}

/**
 * Loads products from Firestore `products` collection.
 * Seeds them automatically if the collection is empty and rules permit writes.
 */
export async function fetchStoreProducts(): Promise<{
  products: Product[];
  source: 'firestore' | 'fallback';
}> {
  try {
    const snap = await getDocs(collection(db, PRODUCTS_COLLECTION));
    if (snap.empty) {
      const seeded = await seedProductsToFirestore();
      if (seeded.ok) {
        return { products: INITIAL_PRODUCTS, source: 'firestore' };
      }
      return { products: INITIAL_PRODUCTS, source: 'fallback' };
    }

    const remoteProducts: Product[] = [];
    snap.forEach((docSnap) => {
      const data = docSnap.data() as Partial<Product>;
      if (data.name && typeof data.price === 'number') {
        remoteProducts.push({
          ...INITIAL_PRODUCTS[0],
          ...data,
          id: docSnap.id,
          slug: data.slug || docSnap.id,
        } as Product);
      }
    });

    if (remoteProducts.length === 0) {
      return { products: INITIAL_PRODUCTS, source: 'fallback' };
    }

    return { products: remoteProducts, source: 'firestore' };
  } catch {
    return { products: INITIAL_PRODUCTS, source: 'fallback' };
  }
}

export async function seedCategoriesToFirestore(): Promise<{ ok: boolean; error?: string }> {
  try {
    await Promise.all(
      CATEGORIES.map((cat, idx) =>
        setDoc(doc(db, CATEGORIES_COLLECTION, cat.id), {
          ...cat,
          order: idx,
          updatedAt: serverTimestamp(),
        })
      )
    );
    return { ok: true };
  } catch (err) {
    return { ok: false, error: err instanceof Error ? err.message : String(err) };
  }
}

export async function seedProductsToFirestore(): Promise<{ ok: boolean; error?: string }> {
  try {
    await Promise.all(
      INITIAL_PRODUCTS.map((product) =>
        setDoc(doc(db, PRODUCTS_COLLECTION, product.id), {
          ...product,
          updatedAt: serverTimestamp(),
        })
      )
    );
    return { ok: true };
  } catch (err) {
    return { ok: false, error: err instanceof Error ? err.message : String(err) };
  }
}

/**
 * Persists a signed-in user's cart and wishlist in their Firestore profile document.
 */
export async function syncUserStoreState(
  uid: string,
  payload: { cart?: CartItem[]; wishlist?: string[] }
): Promise<void> {
  try {
    await setDoc(
      doc(db, 'users', uid),
      {
        ...payload,
        updatedAt: serverTimestamp(),
      },
      { merge: true }
    );
  } catch {
    // Non-blocking: localStorage keeps the shopper's cart/wishlist intact.
  }
}

export async function fetchUserStoreState(
  uid: string
): Promise<{ cart?: CartItem[]; wishlist?: string[] } | null> {
  try {
    const snap = await getDoc(doc(db, 'users', uid));
    if (!snap.exists()) return null;
    const data = snap.data();
    return {
      cart: Array.isArray(data.cart) ? (data.cart as CartItem[]) : undefined,
      wishlist: Array.isArray(data.wishlist) ? (data.wishlist as string[]) : undefined,
    };
  } catch {
    return null;
  }
}

/**
 * Submits a customer order to Firestore `orders` collection.
 */
export async function submitOrder(
  orderInput: Omit<OrderRecord, 'id' | 'status' | 'createdAt'>
): Promise<{ order: OrderRecord; syncedToFirebase: boolean }> {
  const createdAt = new Date().toISOString();
  const baseOrder: Omit<OrderRecord, 'id'> = {
    ...orderInput,
    status: 'התקבלה',
    createdAt,
  };

  try {
    const docRef = await addDoc(collection(db, ORDERS_COLLECTION), {
      ...baseOrder,
      serverCreatedAt: serverTimestamp(),
    });
    return {
      order: { id: docRef.id, ...baseOrder },
      syncedToFirebase: true,
    };
  } catch {
    const fallbackId = `EX-${Date.now().toString().slice(-6)}`;
    return {
      order: { id: fallbackId, ...baseOrder },
      syncedToFirebase: false,
    };
  }
}

/**
 * Fetches recent orders for a signed-in user from Firestore.
 */
export async function fetchUserOrders(uid: string): Promise<OrderRecord[]> {
  try {
    const q = query(
      collection(db, ORDERS_COLLECTION),
      where('userId', '==', uid),
      orderBy('createdAt', 'desc'),
      limit(10)
    );
    const snap = await getDocs(q);
    const orders: OrderRecord[] = [];
    snap.forEach((docSnap) => {
      orders.push({ id: docSnap.id, ...(docSnap.data() as Omit<OrderRecord, 'id'>) });
    });
    return orders;
  } catch {
    return [];
  }
}

/**
 * Saves a newsletter subscriber email to Firestore.
 */
export async function subscribeNewsletter(email: string): Promise<{ ok: boolean; synced: boolean }> {
  const normalized = email.trim().toLowerCase();
  if (!normalized) return { ok: false, synced: false };

  try {
    await setDoc(doc(db, NEWSLETTER_COLLECTION, normalized), {
      email: normalized,
      subscribedAt: serverTimestamp(),
    });
    return { ok: true, synced: true };
  } catch {
    return { ok: true, synced: false };
  }
}
