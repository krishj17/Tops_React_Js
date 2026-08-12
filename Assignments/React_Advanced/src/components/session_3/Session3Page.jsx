import SearchMovie from "./SearchMovie";


export default function Session3Page() {

    return (
        <div className="m-2 bg-amber-100">
            <h1 className="text-4xl">Session 3</h1>

            <div className="border-2 border-blue-500 p-2 m-1">
                <h2 className="text-2xl">Search Movie</h2>
                <SearchMovie />
            </div>
        </div>
    )
}
