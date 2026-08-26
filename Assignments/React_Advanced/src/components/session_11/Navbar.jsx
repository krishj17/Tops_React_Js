import { onAuthStateChanged, signOut } from "firebase/auth"
import { auth } from "../firebase"
import { useEffect, useState } from "react";

function Navbar() {
    const [user, setUser] = useState("");

    useEffect(()=>{
        const unsubscribe = onAuthStateChanged(auth, (currUser)=> {
            setUser(currUser);
        });
        return () => unsubscribe();
    }, []);

    async function handleLogout(){
        try {
            signOut(auth);
        } catch (error) {
            console.log(error)
        }
    }

    return (
        <div>
            <div>Welcome {user && user.email}</div>
            <button className="p-2 rounded text-sm font-semibold"
                onClick={()=> handleLogout()}
            >
                Logout
            </button>
        </div>
    )
}

export default Navbar