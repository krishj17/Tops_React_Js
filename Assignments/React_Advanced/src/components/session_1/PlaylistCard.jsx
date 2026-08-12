
function PlaylistCard({name, artist}) {
    return (
        <div>
            <div className="font-bold">Song Name: {name}</div>
            <div className="italic">Artist: {artist}</div>
        </div>
    )
}

export default PlaylistCard