import { onAuthStateChanged } from "firebase/auth";
import { useEffect, useState } from "react"
import { auth } from "../firebase";
import { Navigate } from "react-router";

function Profile() {
    const [user, setUser] = useState(null);

    useEffect(()=>{
        const unsubscribe = onAuthStateChanged(auth, (currUser)=>{
            setUser(currUser);
        })
        return ()=> unsubscribe();
    }, [])

    
    if(!user){
        console.log("in");
        return <Navigate to={'/session11'} />
    }

    return (
        <div>
            some secure page
        </div>
    )
}

export default Profile