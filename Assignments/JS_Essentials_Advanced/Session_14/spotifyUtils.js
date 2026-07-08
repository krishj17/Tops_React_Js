function formatSongTitle(title){
    return title.split(" ").map((word)=> word.charAt(0).toUpperCase()+word.slice(1)).join(" ")
}

function getSongDurationInMinutes(seconds){
    const min = Math.floor(seconds/60)
    const secondsRem = seconds - min*60 
    return `${min}:${secondsRem}`  
}

export {formatSongTitle, getSongDurationInMinutes}