import { onAuthStateChanged, signInWithEmailAndPassword, signOut } from "firebase/auth";
import { useEffect, useState } from "react"
import { auth } from "../firebase";


function SpotifyAuth() {
    const [user, setUser] = useState(null);
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");

    async function handleLogin(){
        try {
            const userCredentials = await signInWithEmailAndPassword(auth, email, password);
            return userCredentials;
        } catch (error) {
            console.log(error);
        }
    }
    useEffect(()=>{
        const unsubscribe = onAuthStateChanged(auth, (currUser)=>{
            setUser(currUser);
        })
        return ()=> unsubscribe();
    }, [])

    return (
        <div>
            {
                user && user.email 
                ?
                    <div>
                        <div>Welcome {user.email}</div>
                        <button className="border-2" onClick={()=> signOut(auth)}>Logout</button>
                    </div>
                :
                    <div>
                        <input type="text" placeholder="email" onChange={(e)=> setEmail(e.target.value)} />
                        <input type="text" placeholder="password" onChange={(e)=> setPassword(e.target.value)} />
                        <button className="border-2"
                            onClick={()=> handleLogin()}
                        >Signup</button>
                    </div>
            }
        </div>
    )
}

export default SpotifyAuth