
function Playlist({songs}) {
    console.log(songs)
    return (
        <div className="w-max">
            <h2 className="text-xl text-center">Songs</h2>
            <ul className="list-inside list-disc">
                {songs.map((song, idx)=>(
                    <li key={idx}>
                        {song.title} - {song.artist}
                    </li>
                ))}
            </ul>
        </div>
    )
}

export default Playlist