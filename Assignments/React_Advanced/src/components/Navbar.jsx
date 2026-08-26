import { NavLink } from "react-router"

function Navbar() {
    return (
        <>
            <nav className="flex items-center justify-between px-6 py-4 bg-white shadow-sm">
                <div className="space-x-6 flex flex-wrap">
                    <NavLink to={'/session1'} className="text-gray-600 hover:text-black navlink">session1</NavLink>
                    <NavLink to={'/session2'} className="text-gray-600 hover:text-black navlink">session2</NavLink>
                    <NavLink to={'/session3'} className="text-gray-600 hover:text-black navlink">session3</NavLink>
                    <NavLink to={'/session4'} className="text-gray-600 hover:text-black navlink">session4</NavLink>
                    <NavLink to={'/session5'} className="text-gray-600 hover:text-black navlink">session5</NavLink>
                    <NavLink to={'/session6'} className="text-gray-600 hover:text-black navlink">session6</NavLink>
                    <NavLink to={'/session7'} className="text-gray-600 hover:text-black navlink">session7</NavLink>
                    <NavLink to={'/session8'} className="text-gray-600 hover:text-black navlink">session8</NavLink>
                    <NavLink to={'/session9-10'} className="text-gray-600 hover:text-black navlink">session9&10</NavLink>
                    <NavLink to={'/session11'} className="text-gray-600 hover:text-black navlink">session11</NavLink>
                    <NavLink to={'/session12'} className="text-gray-600 hover:text-black navlink">session12</NavLink>
                    <NavLink to={'/session13'} className="text-gray-600 hover:text-black navlink">session13</NavLink>
                    <NavLink to={'/session14'} className="text-gray-600 hover:text-black navlink">session14</NavLink>
                    <NavLink to={'/session15'} className="text-gray-600 hover:text-black navlink">session15</NavLink>
                    <NavLink to={'/session16'} className="text-gray-600 hover:text-black navlink">session16</NavLink>
                    <NavLink to={'/session17'} className="text-gray-600 hover:text-black navlink">session17</NavLink>
                    <NavLink to={'/session18'} className="text-gray-600 hover:text-black navlink">session18</NavLink>
                    <NavLink to={'/session19'} className="text-gray-600 hover:text-black navlink">session19</NavLink>
                </div>
            </nav>  
        </>
    )
}

export default Navbar