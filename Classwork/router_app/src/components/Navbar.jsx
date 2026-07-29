import { NavLink } from "react-router-dom"

function Navbar() {
    return (
        <div>
            <NavLink to={'/'} end>Home</NavLink> | 
            <NavLink to={'/services'} end>Services</NavLink> |
            <NavLink to={'/login'} end>Login</NavLink>
        </div>
    )
}

export default Navbar