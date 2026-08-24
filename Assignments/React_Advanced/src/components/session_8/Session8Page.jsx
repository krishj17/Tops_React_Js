import { useState } from "react";
import Header from "./Header";
import Restaurant from "./Restaurant";
import Playlist from "./Playlist";
import { PlaylistProvider } from "./PlaylistProvider";
import { ThemeProvider } from "./ThemeProvider";
import { AuthProvider } from "./AuthProvider";
import AuthUser from "./AuthUser";



export default function Session8Page() {

    const [count, setCount] = useState(0);

    return (
        <div className="m-2 bg-amber-100">
            <h1 className="text-4xl">Session 8</h1>
            <button onClick={()=> setCount(prev => prev+1)}>{count}</button>

            <div className="border-2 border-blue-500 p-2 m-1">
                <h2 className="text-2xl">Toggle Theme</h2>
                <ThemeProvider>
                    <Header />
                </ThemeProvider>
            </div>

            <div className="border-2 border-blue-500 p-2 m-1">
                <h2 className="text-2xl">Restaurant Favorite Feature</h2>
                <Restaurant />
            </div>

            <div className="border-2 border-blue-500 p-2 m-1">
                <h2 className="text-2xl">Playlist</h2>
                <PlaylistProvider>
                    <Playlist />
                </PlaylistProvider>
            </div>

            <div className="border-2 border-blue-500 p-2 m-1">
                <h2 className="text-2xl">Auth Settings</h2>
                <AuthProvider>
                    <AuthUser />
                </AuthProvider>
            </div>

            {/* <div className="border-2 border-blue-500 p-2 m-1">
                <h2 className="text-2xl">Cart</h2>

                    <div className="p-4">
                        <h1 className="text-3xl font-bold mb-4">My Store</h1>
                        <ProductsList />
                        <hr className="my-6" />
                        <ShoppingCart />
                    </div>
               
            </div> */}
        </div>
    )
}
