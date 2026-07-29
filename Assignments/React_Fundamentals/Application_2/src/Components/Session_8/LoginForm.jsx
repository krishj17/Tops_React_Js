import { useRef, useState } from "react"

function LoginForm() {
    const [loginInfo, setLoginInfo] = useState({username:"", password:""});
    const usernameRef = useRef(null)

    return (
        <div className="w-max">
            <h2 className="text-xl font-bold text-center">Login Form</h2>
            <div className="flex flex-col">
                <input type="text" placeholder="Username" 
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none" 
                    onChange={(e)=> setLoginInfo({...loginInfo, username:e.target.value})}
                    ref={usernameRef} value={loginInfo.username}
                />
                <input type="password" placeholder="Password" 
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none" 
                    onChange={(e)=> setLoginInfo({...loginInfo, password:e.target.value})}
                    value={loginInfo.password}
                />
                <button className="bg-blue-600 hover:bg-blue-700 text-white font-medium py-2 px-4 rounded-lg transition-colors"
                    onClick={()=> {
                        console.log(loginInfo);
                        // do some task.
                        setLoginInfo({username:"", password:""});
                        usernameRef.current.focus();
                    }}
                >Login</button>
            </div>
        </div>
    )
}

export default LoginForm