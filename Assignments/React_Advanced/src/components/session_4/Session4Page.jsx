import Flipkart from "./Flipkart";
import PlaylistCounter from "./PlaylistCounter";

export default function Session4Page() {

    return (
        <div className="m-2 bg-amber-100">
            <h1 className="text-4xl">Session 4</h1>

            <div className="border-2 border-blue-500 p-2 m-1">
                <h2 className="text-2xl">Songs</h2>
                <PlaylistCounter />
            </div>

            <div className="border-2 border-blue-500 p-2 m-1">
                <h2 className="text-2xl">Flipkart</h2>
                <Flipkart />
            </div>
        </div>
    )
}
