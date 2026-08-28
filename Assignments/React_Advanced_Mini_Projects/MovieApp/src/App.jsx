import { Suspense, lazy, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router';
import Navbar from './components/Navbar';
import { onAuthStateChanged } from 'firebase/auth';
import { auth } from './services/firebase';
import { cleanUser, setUser } from './features/authSlice';
import { useDispatch } from 'react-redux';
import { fetchMedia } from './features/mediaSlice';
import { clearWatchlist, fetchWatchlist } from './features/watchlistSlice';

const Home = lazy(() => import('./pages/Home'));
const Watchlist = lazy(() => import('./pages/Watchlist'));
const Auth = lazy(() => import('./pages/Auth'));


export default function App() {
    const dispatch = useDispatch();

    useEffect(()=>{
        dispatch(fetchMedia());
        const unsubscribe = onAuthStateChanged(auth, (user)=>{
            if(user){
                dispatch(setUser({uid: user.uid, email: user.email}));  
                dispatch(fetchWatchlist(user.uid));
            } else {
                dispatch(cleanUser());
                dispatch(clearWatchlist());
            }
        })
        return ()=> unsubscribe();
        
    }, [dispatch])
    
    return (
        <Router>
            <Navbar />
    
            <main className="p-6 bg-gray-950 min-h-screen text-gray-200">
                <Suspense fallback={<div className="text-center mt-10">Loading...</div>}>
                    <Routes>
                        <Route path="/" element={<Home />} />
                        <Route path="/watchlist" element={<Watchlist />} />
                        <Route path="/auth" element={<Auth />} />
                    </Routes>
                </Suspense>
            </main>
        </Router>
    );
}
