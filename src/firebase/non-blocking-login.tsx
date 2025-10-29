
'use client';
import {
  Auth,
  signInAnonymously,
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  signInWithPopup,
  GoogleAuthProvider,
  getAdditionalUserInfo,
  updateProfile
} from 'firebase/auth';
import { getFirestore, doc, setDoc, serverTimestamp, writeBatch } from 'firebase/firestore';
import { initializeFirebase } from '@/firebase';

/** Initiate anonymous sign-in (non-blocking). */
export function initiateAnonymousSignIn(authInstance: Auth): void {
  signInAnonymously(authInstance);
}

/** Initiate email/password sign-up and create user profile in Firestore. */
export function initiateEmailSignUp(authInstance: Auth, name: string, email: string, password: string) {
  createUserWithEmailAndPassword(authInstance, email, password)
    .then(async (userCredential) => {
        const user = userCredential.user;
        
        // Update Firebase Auth profile
        await updateProfile(user, { displayName: name });
        
        const { firestore } = initializeFirebase();
        const batch = writeBatch(firestore);
        
        // Create user document in 'users' collection
        const userRef = doc(firestore, "users", user.uid);
        batch.set(userRef, {
            id: user.uid,
            name: name,
            email: user.email,
            xp: 0,
            wins: 0,
            level: 'Bronze',
            badges: [],
            joinedDate: serverTimestamp(),
            onboardingCompleted: false
        });

        // Create wallet document in 'users/{userId}/wallet' subcollection
        const walletRef = doc(firestore, "users", user.uid, "wallet", user.uid);
        batch.set(walletRef, {
            balance: 0,
            updatedAt: serverTimestamp(),
        });

        await batch.commit();
    });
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
            const batch = writeBatch(firestore);
            
            // Create user document in 'users' collection
            const userRef = doc(firestore, "users", user.uid);
            batch.set(userRef, {
                id: user.uid,
                name: user.displayName,
                email: user.email,
                xp: 0,
                wins: 0,
                level: 'Bronze',
                badges: [],
                joinedDate: serverTimestamp(),
                onboardingCompleted: false,
            });

            // Create wallet document in 'users/{userId}/wallet' subcollection
            const walletRef = doc(firestore, "users", user.uid, "wallet", user.uid);
            batch.set(walletRef, {
                balance: 0,
                updatedAt: serverTimestamp(),
            });
            
            await batch.commit();
        }
    });
}
