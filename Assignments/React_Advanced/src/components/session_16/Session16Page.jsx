import RestaurantList from "./RestaurantList";


export default function Session16Page() {
    return (
        <div className="m-2 bg-amber-100">
            <h1 className="text-4xl">Session 16</h1>

            <div className="border-2 border-blue-500 p-2 m-1">
                <h2 className="text-2xl">Playlist</h2>
                <RestaurantList />
            </div>

        </div>
    )
}