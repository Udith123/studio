'use client';
import {
  Auth,
  signInAnonymously,
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  signInWithPopup,
  GoogleAuthProvider,
  getAdditionalUserInfo,
} from 'firebase/auth';
import { getFirestore, doc, setDoc, serverTimestamp } from 'firebase/firestore';
import { initializeFirebase } from '@/firebase';

/** Initiate anonymous sign-in (non-blocking). */
export function initiateAnonymousSignIn(authInstance: Auth): void {
  signInAnonymously(authInstance);
}

/** Initiate email/password sign-up and create user profile in Firestore. */
export async function initiateEmailSignUp(authInstance: Auth, name: string, email: string, password: string) {
    const userCredential = await createUserWithEmailAndPassword(authInstance, email, password);
    const user = userCredential.user;
    
    // Create user document in Firestore
    const { firestore } = initializeFirebase();
    const userRef = doc(firestore, "users", user.uid);
    
    await setDoc(userRef, {
        id: user.uid,
        name: name,
        email: user.email,
        walletBalance: 0,
        xp: 0,
        wins: 0,
        level: 'Bronze',
        badges: [],
        joinedDate: serverTimestamp(),
    });

    return userCredential;
}


/** Initiate email/password sign-in (non-blocking). */
export function initiateEmailSignIn(authInstance: Auth, email: string, password: string): void {
  signInWithEmailAndPassword(authInstance, email, password);
}

/** Initiate Google sign-in and create user profile if new. */
export function initiateGoogleSignIn(authInstance: Auth): void {
  const provider = new GoogleAuthProvider();
  signInWithPopup(authInstance, provider)
    .then(async (result) => {
        const additionalInfo = getAdditionalUserInfo(result);
        if (additionalInfo?.isNewUser) {
            const user = result.user;
            const { firestore } = initializeFirebase();
            const userRef = doc(firestore, "users", user.uid);

            await setDoc(userRef, {
                id: user.uid,
                name: user.displayName,
                email: user.email,
                walletBalance: 0,
                xp: 0,
                wins: 0,
                level: 'Bronze',
                badges: [],
                joinedDate: serverTimestamp(),
            });
        }
    });
}
