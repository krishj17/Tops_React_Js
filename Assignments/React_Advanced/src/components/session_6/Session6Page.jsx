import PlaylistManager from "./PlaylistManager";
import ProductList from "./ProductList";

export default function Session6Page() {

    return (
        <div className="m-2 bg-amber-100">
            <h1 className="text-4xl">Session 6</h1>

            <div className="border-2 border-blue-500 p-2 m-1">
                <h2 className="text-2xl">Products</h2>
                <ProductList />
            </div>
            
            <div className="border-2 border-blue-500 p-2 m-1">
                <h2 className="text-2xl">PlaylistManager</h2>
                <PlaylistManager />
            </div>
        </div>
    )
}
