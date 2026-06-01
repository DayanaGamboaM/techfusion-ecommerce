import {
  collection,
  getDocs,
  getDoc,
  addDoc,
  updateDoc,
  deleteDoc,
  doc,
  query,
  where,
} from 'firebase/firestore';
import { db } from '@/lib/firebase';
import { Category } from '@/types';

const COLLECTION = 'categories';

export const categoryService = {

  async getAll(): Promise<Category[]> {
    const snapshot = await getDocs(collection(db, COLLECTION));
    return snapshot.docs.map((d) => ({ id: d.id, ...d.data() } as Category));
  },

  async getActive(): Promise<Category[]> {
    const q = query(collection(db, COLLECTION), where('isActive', '==', true));
    const snapshot = await getDocs(q);
    return snapshot.docs.map((d) => ({ id: d.id, ...d.data() } as Category));
  },

  async getById(id: string): Promise<Category | null> {
    const snapshot = await getDoc(doc(db, COLLECTION, id));
    if (!snapshot.exists()) return null;
    return { id: snapshot.id, ...snapshot.data() } as Category;
  },

  async create(data: Omit<Category, 'id'>): Promise<string> {
    const docRef = await addDoc(collection(db, COLLECTION), data);
    return docRef.id;
  },

  async update(id: string, data: Partial<Category>): Promise<void> {
    await updateDoc(doc(db, COLLECTION, id), data);
  },

  async delete(id: string): Promise<void> {
    await deleteDoc(doc(db, COLLECTION, id));
  },

};