// https://jsonplaceholder.typicode.com/posts

import { useState } from "react"
import axios from "axios";

function AddPlaylist() {
    const [playlistName, setPlaylistName] = useState("");
    const [playlistDesc, setPlaylistDesc] = useState("");

    async function savePlaylist(){
        try {
            const response = await axios.post("https://jsonplaceholder.typicode.com/posts", {
                name: playlistName,
                desc: playlistDesc
            }, {timeout:3000});
            if(response.status == 201){
                alert("Playlist Created");
            }
            setPlaylistName("");
            setPlaylistDesc("");
        } catch (error) {
            console.log(error)
        }
    }

    return (
        <div>
            <h1 className="text-2xl">AddPlaylist</h1>
            <div className="w-max">
                <div className="flex flex-col">
                    <input type="text" placeholder="Playlist Name"
                        className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none" 
                        onChange={(e)=> setPlaylistName(e.target.value)}
                        value={playlistName}
                    />
                    <input type="text" placeholder="Playlist Description"
                        className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none" 
                        onChange={(e)=> setPlaylistDesc(e.target.value)}
                        value={playlistDesc}
                    />
                    <button className="bg-blue-600 hover:bg-blue-700 text-white font-medium py-2 px-4 rounded-lg transition-colors"
                    onClick={()=> {
                        savePlaylist()
                    }}
                    >Add</button>
                </div>
            </div>
        </div>
    )
}

export default AddPlaylist