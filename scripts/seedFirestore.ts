import { collection, doc, getDocs, serverTimestamp, setDoc } from 'firebase/firestore';
import { CATEGORIES, INITIAL_PRODUCTS } from '../src/data/products';
import { db } from '../src/firebase';

async function main() {
  console.log('Connecting to Firebase Firestore project: expresshahar...');

  for (let i = 0; i < CATEGORIES.length; i += 1) {
    const category = CATEGORIES[i];
    await setDoc(doc(db, 'categories', category.id), {
      ...category,
      order: i,
      updatedAt: serverTimestamp(),
    });
    console.log(`Saved category: ${category.id} (${category.title})`);
  }

  for (const product of INITIAL_PRODUCTS) {
    await setDoc(doc(db, 'products', product.id), {
      ...product,
      updatedAt: serverTimestamp(),
    });
    console.log(`Saved product: ${product.id} (${product.name})`);
  }

  const catSnap = await getDocs(collection(db, 'categories'));
  const prodSnap = await getDocs(collection(db, 'products'));
  console.log(
    `Verification complete: ${catSnap.size} categories and ${prodSnap.size} products in Firestore.`
  );
}

main()
  .then(() => process.exit(0))
  .catch((err) => {
    console.error('Failed to seed Firestore:', err?.code || err?.message || err);
    process.exit(1);
  });
