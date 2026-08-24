import { useContext, useState } from "react"
import { AuthContext } from "./authContext"

function AuthUser() {
    const { state, dispatch } = useContext(AuthContext);
    const [name, setName] = useState("");

    return (
        <div>
            <p>User: {state.user}</p>
            {
                state.login ?
                    <div>
                        <button className="border-2 px-2 py-1"
                            onClick={()=> dispatch({type: "logout"})}
                        >Logout</button>
                        <div>
                            <input type="text" className="bg-white" placeholder="change name" 
                                onChange={(e)=> setName(e.target.value)} 
                            />
                            <button className="border-2 px-2 py-1"
                                onClick={()=> dispatch({type: "update", payload: name})}
                            >Submit</button>
                        </div>
                    </div>
                :
                    <button className="border-2 px-2 py-1"
                        onClick={()=> dispatch({type: "login"})}
                    >Login</button>
                
            }
        </div>
    )
}

export default AuthUser