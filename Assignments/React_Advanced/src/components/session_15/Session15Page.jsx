import Cart from "./Cart";
import Playlist from "./Playlist";

export default function Session15Page() {
    return (
        <div className="m-2 bg-amber-100">
            <h1 className="text-4xl">Session 15</h1>

            <div className="border-2 border-blue-500 p-2 m-1">
                <h2 className="text-2xl">Playlist</h2>
                <Playlist />
            </div>

            <div className="border-2 border-blue-500 p-2 m-1">
                <h2 className="text-2xl">Cart</h2>
                <Cart />
            </div>
        </div>
    )
}