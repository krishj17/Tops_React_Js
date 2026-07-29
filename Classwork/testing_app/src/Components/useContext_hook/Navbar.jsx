import Profile from "./Profile"

function Navbar() {
    return (
        <div className="p-2 border-2 border-blue-500">
            <h3 className="text-md font-bold">Navbar Section</h3> 
            <Profile /> {/* here you can see, we dont need to pass user as prop. we can access it directly in UserProfile comp. */}
        </div>
    )
}

export default Navbar