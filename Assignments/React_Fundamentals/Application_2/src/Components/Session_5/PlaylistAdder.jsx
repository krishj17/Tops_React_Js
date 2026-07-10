import { useState } from "react";

function PlaylistAdder() {
    const [songName, setSongName] = useState("");
    const [artist, setArtist] = useState("");
    const [songs, setSongs] = useState([]);
    return (
        <div className="w-max">
            <h2 className="text-xl font-bold text-center">Spotify</h2>
            <div className="flex flex-col">
                <input type="text" placeholder="Song Name..." 
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none" 
                    onChange={(e)=> setSongName(e.target.value)} value={songName}
                />
                <input type="text" placeholder="Artist..." 
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none" 
                    onChange={(e)=> setArtist(e.target.value)} value={artist}
                />
                <button className="bg-blue-600 hover:bg-blue-700 text-white font-medium py-2 px-4 rounded-lg transition-colors"
                    onClick={()=> {
                        alert(`Song: ${songName} | Artist: ${artist}`);
                        const newSong = {name:songName, artist:artist}
                        setSongs([...songs, newSong])
                        setSongName("");
                        setArtist("");
                    }}
                >Submit</button>
            </div>
            <div>
                <h2 className="text-lg font-bold text-center">Added Songs</h2>
                <div>
                    {songs.length>0 
                        ? 
                            songs.map((song, i)=>(
                                <div key={i} className="text-center">
                                    {song.name} - {song.artist}
                                </div>
                            )) 
                        :
                            <div>No Songs Available.</div>
                    }
                </div>
            </div>
        </div>

    )
}

export default PlaylistAdder