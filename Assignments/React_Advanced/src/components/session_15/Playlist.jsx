import { useState } from "react";
import { useDispatch, useSelector } from "react-redux"
import { addSong } from "./playlistSlice";

function Playlist() {
    const playlist = useSelector((state)=> state.spotifyPlaylist);
    const dispatch = useDispatch();
    const [song, setSong] = useState({});

    function handleChange(field, value){
        setSong({...song, [field]:value});
    }

    function handleAddSong(){
        const newSong = {...song, id: Date.now()}
        dispatch(addSong(newSong));
        setSong("");
    }


    return (
        <div>       
            <div>
                <h3>Add New Song</h3>
                <input type="text" className="bg-white mx-2" placeholder="title" 
                    onChange={(e)=> handleChange("title", e.target.value)}
                />
                <input type="text" className="bg-white mx-2" placeholder="artist" 
                    onChange={(e)=> handleChange("artist", e.target.value)}
                />
                <button className="border"
                    onClick={handleAddSong}
                >Add</button>
            </div> 
            <table>
                <thead>
                    <tr>
                        <th>Id</th>
                        <th>Title</th>
                        <th>Artist</th>
                    </tr>
                </thead>
                <tbody>
                    {
                        playlist && playlist.map((item)=>(
                            <tr key={item.id}>
                                <td>{item.id}</td>
                                <td>{item.title}</td>
                                <td>{item.artist}</td>
                            </tr>
                        ))
                    }
                </tbody>
            </table>
        </div>
    )
}

export default Playlist