import { useEffect, useState } from "react";
import { auth } from "../firebase"
import Login from "./Login"
import SignUp from "./SignUp"
import { onAuthStateChanged } from "firebase/auth";

export default function Session9_10Page() {
    const [user, setUser] = useState(null);
    useEffect(() => {
        const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
            setUser(currentUser);
        });
        return () => unsubscribe(); 
    }, []);

    return (
        <div className="m-2 bg-amber-100">
            <h1 className="text-4xl">Session 9</h1>
            {
                user && 
                <div>
                    <h2>Welcome, {user.email}!</h2>
                </div>
            }

            <div className="border-2 border-blue-500 p-2 m-1">
                <h2 className="text-2xl">Signup</h2>
                <SignUp />
            </div>

            <div className="border-2 border-blue-500 p-2 m-1">
                <h2 className="text-2xl">Login</h2>
                <Login />
            </div>
        </div>
    )
}
