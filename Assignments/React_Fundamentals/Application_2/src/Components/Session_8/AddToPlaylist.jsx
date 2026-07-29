import { useRef, useState } from "react"

function AddToPlaylist() {
    const [songName, setSongName] = useState("");
    const songNameRef = useRef(null);

    return (
        <div className="w-max">
            <h2 className="text-xl font-bold text-center">Add Song</h2>
            <div className="flex flex-col">
                <input type="text" placeholder="Song Name..."
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none" 
                    ref={songNameRef}
                    onChange={(e)=> setSongName(e.target.value)}
                    value={songName}
                />
                <button className="bg-blue-600 hover:bg-blue-700 text-white font-medium py-2 px-4 rounded-lg transition-colors"
                    onClick={()=>{
                        setSongName("");
                        songNameRef.current.focus();
                    }}
                >Add</button>
            </div>
        </div>
    )
}

export default AddToPlaylist