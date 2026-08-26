import LoginForm from "./LoginForm";
import PlaylistList from "./PlaylistList";


export default function Session19Page() {


    return (
        <div className={"m-2 bg-amber-100"}>
            <h1 className="text-4xl">Session 18</h1>

            <div className="border-2 border-blue-500 p-2 m-1">
                <h2 className="text-2xl">Login Form</h2>
                <LoginForm />
            </div>

            <div className="border-2 border-blue-500 p-2 m-1">
                <h2 className="text-2xl">Playlist</h2>
                <PlaylistList />
            </div>

        </div>
    )
}

// .env files should never be exposed to the internet as they contain the sensitive api keys and encryption hashs for our app.