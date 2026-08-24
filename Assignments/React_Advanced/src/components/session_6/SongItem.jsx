import React from "react";

export const SongItem = React.memo(({ song, onToggleFavorite }) => {
    return (
        <div className="flex items-center justify-between p-3 border-b">
            <div>
                <p className="font-semibold">{song.title}</p>
                <p className="text-sm text-gray-500">{song.artist}</p>
            </div>

            <button
                onClick={() => onToggleFavorite(song.id)}
                className={"px-3 py-1 text-sm rounded-lg border"}
            >
                {song.isFavorite ? "Favorited" : "Favorite"}
            </button>
        </div>
    );
});
