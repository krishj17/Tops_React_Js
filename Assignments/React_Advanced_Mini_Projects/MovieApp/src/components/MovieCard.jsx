export default function MovieCard({ id, title, isWatchlist, onAdd, onDelete }) {
    console.log("movie card rendered: ", title)
    return (
        <div className="p-5 bg-gray-800 rounded-lg flex flex-col gap-6 shadow-md border border-gray-700">
            <h3 className="text-xl font-semibold text-white">{title}</h3>
            
            {!isWatchlist ? (
                <button className="mt-auto bg-red-600 hover:bg-red-700 text-white py-2 rounded transition"
                    onClick={()=> onAdd(id)} 
                >
                    Add to Watchlist
                </button>
            ) : (
                <button className="mt-auto border border-red-600 text-red-500 hover:bg-red-600 hover:text-white py-2 rounded transition"
                    onClick={onDelete}
                >
                    Remove
                </button>
            )}
        </div>
    );
}
