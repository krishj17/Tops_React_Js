import { NavLink } from "react-router-dom"

function Navbar() {
    return (
        <div className="w-40 flex justify-around align-middle">
            <NavLink to={''} end>Home</NavLink>
            <NavLink to={'deals'} end>Deals</NavLink>
            <NavLink to={'cart'} end>Cart</NavLink>
        </div>
    )
}

export default Navbar