import {
  signInWithEmailAndPassword,
  createUserWithEmailAndPassword,
  signInWithPopup,
  GoogleAuthProvider,
  signOut,
  onAuthStateChanged,
  updateProfile,
  User,
} from 'firebase/auth';
import { doc, getDoc, setDoc } from 'firebase/firestore';
import { auth, db } from '@/lib/firebase';
import { UserProfile } from '@/types';

const googleProvider = new GoogleAuthProvider();

export const authService = {

  async login(email: string, password: string): Promise<User> {
    const credential = await signInWithEmailAndPassword(auth, email, password);
    return credential.user;
  },

  async register(email: string, password: string, name: string): Promise<User> {
    const credential = await createUserWithEmailAndPassword(auth, email, password);
    await updateProfile(credential.user, { displayName: name });
    try {
      await authService.createUserProfile(credential.user, name);
    } catch (err) {
      console.error('Error creando perfil en Firestore:', err);
    }
    return credential.user;
  },

  async loginWithGoogle(): Promise<User> {
    const credential = await signInWithPopup(auth, googleProvider);
    await authService.createUserProfile(credential.user, credential.user.displayName ?? '');
    return credential.user;
  },

  async createUserProfile(user: User, name: string): Promise<void> {
    const ref      = doc(db, 'users', user.uid);
    const existing = await getDoc(ref);
    if (!existing.exists()) {
      const profile: UserProfile = {
        id:        user.uid,
        email:     user.email ?? '',
        name:      name,
        photoURL:  user.photoURL ?? undefined,
        role:      'customer',
        wishlist:  [],
        createdAt: new Date().toISOString(),
      };
      await setDoc(ref, profile);
    }
  },

  async getUserProfile(uid: string): Promise<UserProfile | null> {
    const snapshot = await getDoc(doc(db, 'users', uid));
    if (!snapshot.exists()) return null;
    return snapshot.data() as UserProfile;
  },

  async logout(): Promise<void> {
    await signOut(auth);
  },

  onAuthStateChanged(callback: (user: User | null) => void) {
    return onAuthStateChanged(auth, callback);
  },

};