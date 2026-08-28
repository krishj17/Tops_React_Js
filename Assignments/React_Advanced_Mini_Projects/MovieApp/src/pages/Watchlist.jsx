import { useDispatch, useSelector } from 'react-redux';
import MovieCard from '../components/MovieCard';
import Loading from '../components/Loading';
import { removeMovieFromWatchlist } from '../features/watchlistSlice';

export default function Watchlist() {
    const dispatch = useDispatch();
    const { user } = useSelector(state => state.auth);
    const { movies, loading, error } = useSelector(state => state.watchlist);
    function onDelete(id) {
        if (user) {
            dispatch(removeMovieFromWatchlist({ userId: user.uid, id }));
        }
    }

    if (loading) {
        return <Loading message="Loading Watchlist..." />;
    }

    return (
        <div className="max-w-5xl mx-auto">
            <h1 className="text-3xl font-bold mb-6">My Watchlist</h1>

            {error && <p className="text-red-500 mb-4">{error}</p>}
            {!movies.length && !error && <p className="text-gray-400">Your watchlist is empty.</p>}
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
                {movies.map(movie => (
                    <MovieCard
                        key={movie.id}
                        id={movie.id}
                        title={movie.title}
                        isWatchlist={true}
                        onDelete={() => onDelete(movie.id)}
                    />
                ))}
            </div>
        </div>
    );
}
