import Navbar from "../components/Navbar"
import { Outlet } from "react-router-dom";

function MainLayout() {
    return (
        <>
            <Navbar />
            <Outlet />
            {/* Footer here */}
            {/* Other components that persists across pages here. */}
        </>
    )
}

export default MainLayout