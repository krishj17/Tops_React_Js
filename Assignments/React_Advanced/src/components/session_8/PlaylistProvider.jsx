import { useMemo, useReducer } from "react";
import { PlaylistContext } from "./PlaylistContext";


function playlistReducer(state, action){
    switch (action.type) {
        case "increase":
            return {...state, volume: state.volume+10};
        case "decrease":
            return {...state, volume: state.volume-10};
        default:
            return state;
    }
}

export function PlaylistProvider({ children }){
    const [state, dispatch] = useReducer(playlistReducer, {currentSong:"hello", volume: 10})

    const contextValue = useMemo(()=> {
        return {state, dispatch}
    }, [state]); // only change when state value changes.

    return (
        <PlaylistContext.Provider value={contextValue}>
            { children }
        </PlaylistContext.Provider>
    )
}