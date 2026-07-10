import { useState } from "react"

function LoginForm() {
    const [username, setUsername] = useState("");
    const [password, setPassword] = useState("");
    return (
        <div className="w-max">
            <h2>Login</h2>
            <div className="flex flex-col">
                <input type="text" placeholder="Username" className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none" 
                    onChange={(e)=> setUsername(e.target.value)} value={username}
                />
                <input type="password" placeholder="Password" className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none" 
                    onChange={(e)=> setPassword(e.target.value)} value={password}
                />
                <button className="bg-blue-600 hover:bg-blue-700 text-white font-medium py-2 px-4 rounded-lg transition-colors"
                    onClick={()=> {
                        alert(`Username: ${username} | Password: ${password}`);
                        setUsername("");
                        setPassword("");
                    }}
                >Submit</button>
            </div>
        </div>

    )
}

export default LoginForm