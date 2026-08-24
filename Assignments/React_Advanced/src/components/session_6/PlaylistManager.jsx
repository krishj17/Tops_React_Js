// 📁 src/PlaylistManager.jsx
import { useState, useCallback } from "react";
import { SongItem } from "./SongItem";

const INITIAL_PLAYLIST = [
    { id: 1, title: "Bohemian Rhapsody", artist: "Queen", isFavorite: false },
    { id: 2, title: "Hotel California", artist: "Eagles", isFavorite: false },
    {
        id: 3,
        title: "Stairway to Heaven",
        artist: "Led Zeppelin",
        isFavorite: false,
    },
];

export default function PlaylistManager() {
    const [songs, setSongs] = useState(INITIAL_PLAYLIST);

    const toggleFavorite = useCallback((id) => {
        setSongs((prevSongs) =>
            prevSongs.map((song) =>
                song.id === id
                    ? { ...song, isFavorite: !song.isFavorite }
                    : song,
            ),
        );
    }, []);

    return (
        <div >

            <div className="border rounded-lg overflow-hidden">
                {songs.map((song) => (
                    <SongItem
                        key={song.id}
                        song={song}
                        onToggleFavorite={toggleFavorite}
                    />
                ))}
            </div>
        </div>
    );
}
