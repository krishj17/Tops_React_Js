import { useReducer, useState } from "react"
import { songsReducer } from "./playlistReducer";

function Playlist() {
    const [songs, dispatch] = useReducer(songsReducer, []);
    const [songName, setSongName] = useState("");
    const [editId, setEditId] = useState(null);

    function handleAddSong(){
        const newSong = {
            id: Date.now(),
            title: songName
        }
        dispatch({type: "ADD_SONG", payload: newSong})
        setSongName("");
    }

    function handleEditSong(){
        const editedSong = {
            id: editId,
            title: songName
        }
        dispatch({type: "EDIT_SONG", payload: editedSong})
        setSongName("");
        setEditId(null);
    }

    return (
        <div className="p-4 space-y-3">
            <input type="text" placeholder="Search" className="bg-white px-2 py-1 rounded-2xl focus:outline-0"
                value={songName} onChange={(e)=> setSongName(e.target.value)} 
            />
            {
                editId==null
                ?
                    <button className="bg-blue-600 text-white px-3 py-1 rounded-lg" onClick={handleAddSong}>Add Song</button>
                :
                    <button className="bg-blue-600 text-white px-3 py-1 rounded-lg" onClick={handleEditSong}>Edit Song</button>
            }
            
            <ul>
                {songs.map((song) => (
                <li key={song.id} className="flex justify-between items-center py-1">
                    <span>{song.title}</span>
                    <button className="text-blue-500 text-sm" onClick={() => {
                        setSongName(song.title);
                        setEditId(song.id);
                    }}>
                        Edit
                    </button>
                    <button className="text-red-500 text-sm" onClick={() => dispatch({ type: "REMOVE_SONG", payload: song.id })}>
                        Remove
                    </button>
                </li>
                ))}
            </ul>
        </div>
    )
}

export default Playlist