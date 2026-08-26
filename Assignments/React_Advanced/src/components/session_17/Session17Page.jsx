import LoginForm from "./LoginForm";
import PlaylistForm from "./PlaylistForm";


export default function Session17Page() {
    return (
        <div className="m-2 bg-amber-100">
            <h1 className="text-4xl">Session 17</h1>

            <div className="border-2 border-blue-500 p-2 m-1">
                <h2 className="text-2xl">Login</h2>
                <LoginForm />
            </div>

            <div className="border-2 border-blue-500 p-2 m-1">
                <h2 className="text-2xl">Playlist</h2>
                <PlaylistForm />
            </div>

        </div>
    )
}