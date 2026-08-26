import { useState } from "react"
import { useDispatch, useSelector } from "react-redux";
import { addSong, removeSong } from "./playlistReducer";

function PlaylistManager() {
    const [song, setSong] = useState("");
    const songs = useSelector(state=> state.playlist);
    const dispatch = useDispatch();

    return (
        <div>
            <div>
                <input type="text" placeholder="song name" value={song} onChange={(e)=> setSong(e.target.value)} />
                <button className="border" onClick={()=> {
                    dispatch(addSong(song));
                    setSong("");
                }}>Save</button>
            </div>
            <div>
                <h3>Songs</h3>  
                {
                    songs && songs.map((song, idx)=>(
                        <div key={idx}>
                            <span>{song}</span>
                            <button className="border"
                                onClick={()=> dispatch(removeSong(song))}
                            >Delete</button>
                        </div>
                    ))
                }
            </div>
        </div>
    )
}

export default PlaylistManager