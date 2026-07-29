import { NavLink, Outlet } from "react-router-dom"


function AdminLayout() {
    return (
        <>
            <h1>ABC Admin Panel</h1>  
            
            <div> {/* Navbar */}
                <NavLink to={''} end>Dashboard</NavLink> |
                <NavLink to={'Settings'} end>Settings</NavLink>
            </div>

            <Outlet />
            {/* Other comps. */}
        </>
    )
}

export default AdminLayout