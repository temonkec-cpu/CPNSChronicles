import { auth, GoogleAuthProvider, GithubAuthProvider, createUserWithEmailAndPassword, signInWithEmailAndPassword, signInWithPopup, onAuthStateChanged, updateProfile } from 'firebase/auth';
import { getDatabase, ref, set, get, child } from 'firebase/database';

const googleProvider = new GoogleAuthProvider();
const githubProvider = new GithubAuthProvider();

export const providerLogin = async (providerType) => {
  try {
    let provider;
    if (providerType === 'google') {
      provider = googleProvider;
    } else if (providerType === 'github') {
      provider = githubProvider;
    }
    
    const result = await signInWithPopup(auth, provider);
    return { user: result.user, error: null };
  } catch (error) {
    return { user: null, error: error.message };
  }
};

export const emailLogin = async (email, password, isRegister = false) => {
  try {
    let userCredential;
    if (isRegister) {
      userCredential = await createUserWithEmailAndPassword(auth, email, password);
      await updateProfile(auth.currentUser, {
        displayName: email.split('@')[0],
        photoURL: `https://ui-avatars.com/api/?name=${encodeURIComponent(email.split('@')[0])}&background=random`
      });
    } else {
      userCredential = await signInWithEmailAndPassword(auth, email, password);
    }
    
    return { user: userCredential.user, error: null };
  } catch (error) {
    return { user: null, error: error.message };
  }
};

export const signOutUser = async () => {
  try {
    await auth.signOut();
    return { success: true, error: null };
  } catch (error) {
    return { success: false, error: error.message };
  }
};

export const onAuthStateChange = (callback) => {
  return onAuthStateChanged(auth, callback);
};

export const getUserProfile = async (userId) => {
  const db = getDatabase();
  const userRef = ref(db, `users/${userId}`);
  try {
    const snapshot = await get(child(userRef, '/'));
    if (snapshot.exists()) {
      return snapshot.val();
    }
    return null;
  } catch (error) {
    console.error('Error fetching user profile:', error);
    return null;
  }
};

export const saveUserProfile = async (userId, profileData) => {
  const db = getDatabase();
  try {
    await set(ref(db, `users/${userId}`), {
      ...profileData,
      createdAt: Date.now()
    });
    return { success: true, error: null };
  } catch (error) {
    console.error('Error saving user profile:', error);
    return { success: false, error: error.message };
  }
};

export const updatePlayerStats = async (userId, stats) => {
  const db = getDatabase();
  try {
    await set(ref(db, `users/${userId}/playerStats`), stats);
    return { success: true, error: null };
  } catch (error) {
    console.error('Error updating player stats:', error);
    return { success: false, error: error.message };
  }
};
