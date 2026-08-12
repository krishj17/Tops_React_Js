import { UserContext } from "./Context";
import FlipkartProductList from "./FlipkartProductList";
import LikeCounter from "./LikeCounter";
import PlaylistCard from "./PlaylistCard";
import SampleApp from "./SampleApp";


export default function Session1Page() {
    const songData = [
        {name: "hello", artist: "adele"},
        {name: "hotd", artist: "ramin"},
        {name: "dune", artist: "zimmer"}
    ];

    const userObj = {name: "kris", email: "kris@gmail.com", like: 0};
    
    return (
        <div className="m-2 bg-amber-100">
            <h1 className="text-4xl">Session 1</h1>
            <div className="border-2 border-blue-500 p-2 m-1">
                <h2 className="text-2xl">Songs</h2>
                {
                    songData.map((song, idx)=> (
                        <PlaylistCard key={idx} name={song.name} artist={song.artist} />
                    ))
                }
            </div>
            
            <div className="border-2 border-blue-500 p-2 m-1">
                <h2 className="text-2xl">LikeCounter</h2>
                <LikeCounter />
            </div>

            <div className="border-2 border-blue-500 p-2 m-1">
                <h2 className="text-2xl">UseContext Example</h2>
                <UserContext.Provider value={{userObj}}>
                    <SampleApp />
                </UserContext.Provider>
            </div>

            <div className="border-2 border-blue-500 p-2 m-1">
                <h2 className="text-2xl">FlipkartProductList</h2>
                <FlipkartProductList />
            </div>
        </div>
    )
}
