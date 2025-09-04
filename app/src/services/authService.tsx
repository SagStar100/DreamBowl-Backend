import {
  UserCredential,
  createUserWithEmailAndPassword,
  signOut as fbSignOut,
  signInWithEmailAndPassword,
} from 'firebase/auth';
import { doc, serverTimestamp, setDoc } from 'firebase/firestore';
import { auth, db } from '../firebase';

export interface FanProfile {
  name: string;
  email: string;
  favoriteTeam: string;
  role?: 'fan' | 'vendor' | 'sponsor' | 'admin';
}

export async function signUp(email: string, password: string, profile: FanProfile): Promise<UserCredential> {
  const userCred = await createUserWithEmailAndPassword(auth, email, password);
  await setDoc(doc(db, 'Users', userCred.user.uid), {
    name: profile.name,
    email: profile.email,
    favoriteTeam: profile.favoriteTeam,
    role: 'fan',                 // 👈 default role
    createdAt: serverTimestamp(),
  });
  return userCred;
}

export async function signIn(email: string, password: string) {
  return await signInWithEmailAndPassword(auth, email, password);
}

export async function signOut() {
  await fbSignOut(auth);
}
