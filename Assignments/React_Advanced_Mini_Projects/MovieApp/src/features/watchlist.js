import { 
    collection, 
    doc, 
    addDoc,
    getDocs, 
    deleteDoc, 
    serverTimestamp,
    query,
    orderBy
} from 'firebase/firestore';
import { db } from '../services/firebase';


export async function addToWatchlist(userId, title) {
    try {
        const movieRef = await addDoc(collection(db, 'users', userId, 'watchlist'), {
            title,
            addedAt: serverTimestamp()
        });

        return { id: movieRef.id, title };
    } catch (error) {
        console.error("Error adding to watchlist:", error);
        throw error;
    }
}

export async function getWatchlist(userId) {
    try {
        const watchlistRef = collection(db, 'users', userId, 'watchlist');
        const q = query(watchlistRef, orderBy('addedAt', 'desc'));
        const snapshot = await getDocs(q);
        const watchlist = snapshot.docs.map((snapshotDoc) => ({
            id: snapshotDoc.id,
            title: snapshotDoc.data().title
        }));
        return watchlist;
    } catch (error) {
        console.error("Error fetching watchlist:", error);
        throw error;
    }
}

export async function removeFromWatchlist(userId, id) {
    try {
        const movieRef = doc(db, 'users', userId, 'watchlist', id);
        await deleteDoc(movieRef);
        return { success: true };
    } catch (error) {
        console.error("Error removing from watchlist:", error);
        throw error;
    }
}
