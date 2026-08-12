
export const songsReducer = (songs, action)=>{
    switch (action.type) {
        case "ADD_SONG":
            return [...songs, action.payload];
        case "REMOVE_SONG":
            return songs.filter((song)=> song.id !== action.payload)
        case "EDIT_SONG":
            return songs.map((song)=> {
                if(song.id == action.payload.id){
                    return action.payload
                }
                return song
            })
            
        default:
            songs;
    }
}