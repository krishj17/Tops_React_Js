import { useState, useEffect } from "react";

function Home() {
    const [songs, setSongs] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetch("https://dummyjson.com/products?limit=5")
        .then((res) => res.json())
        .then((data) => {
            setSongs(
                data.products.map((item) => ({
                    id: item.id,
                    title: item.title,
                    rating: item.rating,
                })),
            );
            setLoading(false);
        })
        .catch(() => setLoading(false));
    }, []);

    return (
        <div className="max-w-2xl mx-auto p-6">
            <h2 className="text-2xl font-bold mb-4 text-gray-800 dark:text-white">
                Trending Track Scores
            </h2>

            {loading ? (
                <p className="text-gray-500">Loading top tracks...</p>
            ) : (
                <div className="space-y-3">
                    {songs.map((song) => (
                        <div
                            key={song.id}
                            className="flex justify-between items-center p-4 rounded-lg bg-gray-50 dark:bg-gray-800 border border-gray-200 dark:border-gray-700"
                        >
                            <span className="font-medium text-gray-700 dark:text-gray-200">
                                {song.title}
                            </span>
                            <span className="px-2.5 py-1 text-xs font-semibold rounded-full bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200">
                                ★ {song.rating} / 5
                            </span>
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
}

export default Home;