import { useReducer } from "react"
import { AuthContext } from "./authContext";

function authReducer(state, action){
    switch (action.type) {
        case "login":
            return {login:true, user:"krish"}
        case "logout":
            return {login:false, user:""}
        case "update":
            return {...state, user:action.payload}
        default:
            state;
    }
}

export function AuthProvider({children}){

    const [state, dispatch] = useReducer(authReducer, {login: false, user: ""})

    return (
        <AuthContext.Provider value={{state, dispatch}}>
            {children}
        </AuthContext.Provider>
    )
}