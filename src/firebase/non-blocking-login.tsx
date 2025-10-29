
'use client';
import {
  Auth,
  signInAnonymously,
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  signInWithPopup,
  GoogleAuthProvider,
  getAdditionalUserInfo,
  updateProfile,
  type UserCredential
} from 'firebase/auth';
import { getFirestore, doc, setDoc, serverTimestamp, writeBatch } from 'firebase/firestore';
import { initializeFirebase } from '@/firebase';

/** Initiate anonymous sign-in (non-blocking). */
export function initiateAnonymousSignIn(authInstance: Auth): void {
  signInAnonymously(authInstance);
}

/** Initiate email/password sign-up and create user profile in Firestore. */
export async function initiateEmailSignUp(authInstance: Auth, name: string, email: string, password: string) {
    const userCredential = await createUserWithEmailAndPassword(authInstance, email, password);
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
        onboardingCompleted: false,
        location: '',
        country: '',
        panCard: '',
        age: null,
        gender: 'prefer-not-to-say',
        pincode: '',
    });

    // Create wallet document in 'users/{userId}/wallet' subcollection
    const walletRef = doc(firestore, "users", user.uid, "wallet", user.uid);
    batch.set(walletRef, {
        balance: 0,
        updatedAt: serverTimestamp(),
    });

    await batch.commit();

    return userCredential;
}


/** Initiate email/password sign-in (blocking to allow for error handling). */
export async function initiateEmailSignIn(authInstance: Auth, email: string, password: string): Promise<UserCredential> {
  try {
    return await signInWithEmailAndPassword(authInstance, email, password);
  } catch (error: any) {
    let userFriendlyMessage = "An unexpected error occurred. Please try again.";
    switch (error.code) {
      case 'auth/user-not-found':
        userFriendlyMessage = "No account found with this email address.";
        break;
      case 'auth/wrong-password':
        userFriendlyMessage = "Incorrect password. Please try again.";
        break;
      case 'auth/invalid-email':
        userFriendlyMessage = "The email address is not valid.";
        break;
       case 'auth/invalid-credential':
        userFriendlyMessage = "Incorrect email or password. Please try again.";
        break;
      case 'auth/user-disabled':
        userFriendlyMessage = "This account has been disabled.";
        break;
      default:
        // Keep the generic message for other errors
        break;
    }
    // Re-throw a new error with a user-friendly message
    throw new Error(userFriendlyMessage);
  }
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
                location: '',
                country: '',
                panCard: '',
                age: null,
                gender: 'prefer-not-to-say',
                pincode: '',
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
