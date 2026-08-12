import Clock from "./Clock";
import MoviesList from "./MoviesList";
import { PostCard } from "./PostCard";
import Songs from "./Songs";

export default function Session2Page() {

    return (
        <div className="m-2 bg-amber-100">
            <h1 className="text-4xl">Session 2</h1>

            <div className="border-2 border-blue-500 p-2 m-1">
                <h2 className="text-2xl">Time</h2>
                <Clock />
            </div>

            <div className="border-2 border-blue-500 p-2 m-1">
                <h2 className="text-2xl">Movies</h2>
                <MoviesList />
            </div>
            
            <div className="border-2 border-blue-500 p-2 m-1">
                <h2 className="text-2xl">Like</h2>
                <PostCard />
            </div>

            <div className="border-2 border-blue-500 p-2 m-1">
                <h2 className="text-2xl">Like</h2>
                <Songs />
            </div>
        </div>
    )
}
