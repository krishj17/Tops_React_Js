import { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { addSong, deleteSong, editSong } from "./playlistSlice";

function PlaylistList() {
    const [song, setSong] = useState("");
    const [editId, setEditId] = useState(null);
    const songs = useSelector((state) => state.playlist2);
    const dispatch = useDispatch();

    return (
        <div className="p-6">
            <div>
                <input type="text" className="border px-2" placeholder="song name" value={song} 
                    onChange={(e) => setSong(e.target.value)} 
                />
                <button className="border px-2 ml-2" onClick={() => {
                    if (!song) return;
                    if (editId) {
                        dispatch(editSong({ id: editId, name: song }));
                        setEditId(null);
                    } else {
                        dispatch(addSong({ id: Date.now(), name: song }));
                    }
                    setSong("");
                }}>{editId ? "Update" : "Save"}</button>
            </div>
            <div className="mt-4">
                <h3>Songs</h3>
                {
                    songs && songs.map((item) => (
                        <div key={item.id} className="flex gap-4 mt-2">
                            <span>{item.name}</span>
                            <button className="border px-2 text-blue-500" onClick={() => {
                                setSong(item.name);
                                setEditId(item.id);
                            }}>Edit</button>
                            <button className="border px-2 text-red-500" onClick={() => dispatch(deleteSong(item.id))}>Delete</button>
                        </div>
                    ))
                }
            </div>
        </div>
    );
}

export default PlaylistList;
