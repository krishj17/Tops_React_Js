import LiveCommentsFeed from "./LiveCommentsFeed";
import PlaylistEditor from "./PlaylistEditor";


export default function Session13Page() {
    return (
        <div className="m-2 bg-amber-100">
            <h1 className="text-4xl">Session 13</h1>

            <div className="border-2 border-blue-500 p-2 m-1">
                <h2 className="text-2xl">Playlist</h2>
                <PlaylistEditor />
            </div>

            <div className="border-2 border-blue-500 p-2 m-1">
                <h2 className="text-2xl">Live comments</h2>
                <LiveCommentsFeed />
            </div>
        </div>
    )
}