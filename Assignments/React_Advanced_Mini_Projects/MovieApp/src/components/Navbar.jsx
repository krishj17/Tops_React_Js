import { useDispatch, useSelector } from "react-redux";
import { NavLink } from "react-router";
import { cleanUser } from "../features/authSlice";
import { clearWatchlist } from "../features/watchlistSlice";
import { signOut } from "firebase/auth";
import { auth } from "../services/firebase";

export default function Navbar() {
    const user = useSelector(state=> state.auth);
    const dispatch = useDispatch();

    async function onLogout() {
        await signOut(auth);
        dispatch(cleanUser());
        dispatch(clearWatchlist());
    }

    return (
        <nav className="p-4 bg-gray-900 text-white flex justify-between items-center">
            <NavLink to="/" className="font-bold text-red-500 text-xl">MovieBase</NavLink>
            <div className="space-x-6 font-medium">
                <NavLink to="/" className="hover:text-red-400">Home</NavLink>
                <NavLink to="/watchlist" className="hover:text-red-400">Watchlist</NavLink>
                {
                    user.user
                    ? 
                        <button className="hover:text-red-400"
                            onClick={onLogout}
                        >Logout</button>
                    :
                    <NavLink to="/auth" className="hover:text-red-400">Auth</NavLink>
                }
            </div>
        </nav>
    );
}
