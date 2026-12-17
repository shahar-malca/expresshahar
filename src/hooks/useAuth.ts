import { useEffect, useState } from 'react';
import {
  createUserWithEmailAndPassword,
  onAuthStateChanged,
  signInWithEmailAndPassword,
  signOut,
  type User,
  type UserCredential,
} from 'firebase/auth';
import { doc, getDoc, setDoc, serverTimestamp } from 'firebase/firestore';
import { auth, db } from '../firebase';

export interface UserData {
  firstName: string;
  lastName: string;
  age: string;
  username: string;
  email: string;
}

export interface UserProfile {
  firstName?: string;
  lastName?: string;
  username?: string;
  email?: string;
  age?: number;
}

interface AuthError {
  code: string;
  message: string;
}

function mapFirebaseAuthError(err: AuthError): string {
  switch (err.code) {
    case 'auth/email-already-in-use':
      return 'כתובת האימייל הזו כבר רשומה במערכת. ניתן להתחבר איתה.';
    case 'auth/invalid-email':
      return 'כתובת האימייל אינה תקינה.';
    case 'auth/operation-not-allowed':
      return 'התחברות עם אימייל וסיסמה אינה מופעלת בפרויקט Firebase.';
    case 'auth/weak-password':
      return 'הסיסמה חלשה מדי. יש לבחור סיסמה באורך 6 תווים לפחות.';
    case 'auth/invalid-credential':
    case 'auth/wrong-password':
    case 'auth/user-not-found':
      return 'אימייל או סיסמה שגויים. נסי שוב.';
    case 'auth/too-many-requests':
      return 'יותר מדי ניסיונות התחברות. המתיני רגע ונסי שוב.';
    default:
      return err.message || 'אירעה שגיאה באימות. נסי שוב.';
  }
}

export const useAuth = () => {
  const [user, setUser] = useState<User | null>(null);
  const [userProfile, setUserProfile] = useState<UserProfile | null>(null);
  const [authReady, setAuthReady] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (firebaseUser) => {
      setUser(firebaseUser);
      if (firebaseUser) {
        try {
          const snap = await getDoc(doc(db, 'users', firebaseUser.uid));
          if (snap.exists()) {
            setUserProfile(snap.data() as UserProfile);
          } else {
            setUserProfile({ email: firebaseUser.email ?? undefined });
          }
        } catch {
          setUserProfile({ email: firebaseUser.email ?? undefined });
        }
      } else {
        setUserProfile(null);
      }
      setAuthReady(true);
    });

    return () => unsubscribe();
  }, []);

  const registerUser = async (userData: UserData, password: string): Promise<boolean> => {
    setLoading(true);
    setError(null);

    try {
      const userCredential: UserCredential = await createUserWithEmailAndPassword(
        auth,
        userData.email,
        password
      );

      const profileDoc = {
        firstName: userData.firstName,
        lastName: userData.lastName,
        age: parseInt(userData.age, 10) || 18,
        username: userData.username,
        email: userData.email,
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
      };

      await setDoc(doc(db, 'users', userCredential.user.uid), profileDoc, { merge: true });
      setUserProfile({
        firstName: userData.firstName,
        lastName: userData.lastName,
        age: profileDoc.age,
        username: userData.username,
        email: userData.email,
      });

      setLoading(false);
      return true;
    } catch (err) {
      const authError = err as AuthError;
      setLoading(false);
      setError(mapFirebaseAuthError(authError));
      return false;
    }
  };

  const loginUser = async (email: string, password: string): Promise<boolean> => {
    setLoading(true);
    setError(null);

    try {
      await signInWithEmailAndPassword(auth, email, password);
      setLoading(false);
      return true;
    } catch (err) {
      const authError = err as AuthError;
      setLoading(false);
      setError(mapFirebaseAuthError(authError));
      return false;
    }
  };

  const logoutUser = async (): Promise<void> => {
    setError(null);
    await signOut(auth);
  };

  const clearError = () => setError(null);

  return {
    user,
    userProfile,
    authReady,
    registerUser,
    loginUser,
    logoutUser,
    clearError,
    loading,
    error,
  };
};
