import { NavLink, Route, Routes } from "react-router";
import Navbar from "./Navbar";
import SpotifyAuth from "./SpotifyAuth";
import Profile from "./Profile";

export default function Session11Page() {
    return (
        <div className="m-2 bg-amber-100">
            <Routes>
                <Route path="/profile" element={<Profile/>} />
            </Routes>

            <h1 className="text-4xl">Session 11</h1>
            <NavLink to={'/profile'}>Profile</NavLink>

            <div className="border-2 border-blue-500 p-2 m-1">
                <h2 className="text-2xl">Auth state</h2>
                <Navbar />
            </div>

            <div className="border-2 border-blue-500 p-2 m-1">
                <h2 className="text-2xl">Spotify auth</h2>
                <SpotifyAuth />
            </div>
        </div>
    )
}
