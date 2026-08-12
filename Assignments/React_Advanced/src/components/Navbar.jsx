import { NavLink } from "react-router"

function Navbar() {
    return (
        <>
            <nav className="flex items-center justify-between px-6 py-4 bg-white shadow-sm">
                <div className="space-x-6">
                    <NavLink to={'/session1'} className="text-gray-600 hover:text-black navlink">session1</NavLink>
                    <NavLink to={'/session2'} className="text-gray-600 hover:text-black navlink">session2</NavLink>
                    <NavLink to={'/session3'} className="text-gray-600 hover:text-black navlink">session3</NavLink>
                    <NavLink to={'/session4'} className="text-gray-600 hover:text-black navlink">session4</NavLink>
                    <NavLink to={'/session5'} className="text-gray-600 hover:text-black navlink">session5</NavLink>
                </div>
            </nav>  
        </>
    )
}

export default Navbar