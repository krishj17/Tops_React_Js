import { useDispatch, useSelector } from 'react-redux';
import MovieCard from '../components/MovieCard';
import Loading from '../components/Loading';
import { addMovieToWatchlist } from '../features/watchlistSlice';
import { useMemo, useState } from 'react';

export default function Home() {
    const { loading: authLoading, user } = useSelector(state => state.auth);
    const { loading:mediaLoading, media, error } = useSelector(state => state.media);
    const { movies } = useSelector(state => state.watchlist);
    const [search, setSearch] = useState("");
    const dispatch = useDispatch();


    const filteredResult = useMemo(()=>{
        if(media)
            return media.filter((movie)=> movie.title.toLowerCase().includes(search.toLowerCase()))
    }, [media, search]);

    if (authLoading || mediaLoading) {
        return <Loading message={authLoading ? "Verifying Session..." : "Fetching Movies..."} />;
    }
    function onAdd(id){
        const movie = media.find(movie=> movie.id === id)
        if (user && movie) {
            dispatch(addMovieToWatchlist({ userId: user.uid, title: movie.title }))
        }
    }

    return (
        <div className="max-w-5xl mx-auto">
            <h1 className="text-3xl font-bold mb-6">Discover Movies</h1>
            
            <div className="flex gap-2 mb-8 max-w-xl">
                <input type="text" placeholder="Search for movies..." 
                    className="w-full p-3 rounded bg-gray-800 border border-gray-700 text-white focus:outline-none focus:border-red-500"
                    onChange={(e)=> setSearch(e.target.value)} value={search}
                />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
                {
                    error && <div className="text-red-500">{error}</div>
                }
                {
                    filteredResult && filteredResult.map(item=> (
                        <MovieCard 
                            key={item.id} 
                            id={item.id}
                            title={item.title} 
                            isWatchlist={movies.some(movie=> movie.title==item.title)} 
                            onAdd={onAdd}    
                        />
                    ))
                }
            </div>
        </div>
    );
}
