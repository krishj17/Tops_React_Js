import React, { useContext } from "react"
import { PlaylistContext } from "./PlaylistContext";


const Playlist = React.memo(()=> {
    console.log("playlist rendered")
    const { state, dispatch } = useContext(PlaylistContext);
    return (
        <div>
            <p>song1</p>
            <p>song2</p>
            <p>song3</p>
            <p>song4</p>

            <p>Volume: {state.volume}</p>
            <button className="border-2 px-2 py-1"
                onClick={()=> dispatch({type: "increase"})}
            >+</button>
            <button className="border-2 px-2 py-1"
                onClick={()=> dispatch({type: "decrease"})}
            >-</button>
        </div>
        
    )
})

export default Playlist