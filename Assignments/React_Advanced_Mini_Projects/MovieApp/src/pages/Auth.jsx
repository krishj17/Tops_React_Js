import { useState } from "react";
import { useDispatch } from 'react-redux'
import { loginUser, registerUser } from "../features/authSlice";
import { useNavigate } from "react-router";

export default function Auth() {
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const dispatch = useDispatch()
    const navigate = useNavigate();
    const [isLogin, setIsLogin] = useState(false); 

    function handleRegister(){
        dispatch(registerUser({email: email, password: password}))
        setEmail("");
        setPassword("");
        navigate('/');
    }

    function handleLogin(){
        dispatch(loginUser({email: email, password: password}))
        setEmail("");
        setPassword("");
        navigate('/');
    }

    return (
        <div className="max-w-md mx-auto mt-20 bg-gray-800 p-8 rounded-lg shadow-lg border border-gray-700">
            <h2 className="text-2xl font-bold mb-6 text-center text-white">{isLogin ? "Login" : "Register"}</h2>
            
            <div className="flex flex-col gap-4">
                <input type="email" placeholder="Email address" required 
                    className="p-3 rounded bg-gray-900 border border-gray-700 text-white focus:outline-none focus:border-red-500"   
                    onChange={(e)=>  setEmail(e.target.value)} value={email}
                />
                <input type="password" placeholder="Password" required 
                    className="p-3 rounded bg-gray-900 border border-gray-700 text-white focus:outline-none focus:border-red-500"
                    onChange={(e)=> setPassword(e.target.value)} value={password}
                />
                <div className="flex flex-col">
                    <button className="mt-2 bg-red-600 hover:bg-red-700 text-white p-3 rounded font-bold transition w-full"
                        onClick={isLogin ? handleLogin : handleRegister}
                    > { isLogin ? "Login" : "Register"}</button>
                    <div className="flex justify-end">
                        <button className="text-red-500 hover:text-red-400 "
                            onClick={()=> setIsLogin(prev=> !prev)}
                        >{isLogin ? "Need an account? Register" : "Already have an account? Login"}</button>
                    </div>
                </div>          
            </div>
        </div>
    );
}