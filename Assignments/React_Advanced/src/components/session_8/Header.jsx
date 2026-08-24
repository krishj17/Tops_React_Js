import React, { useContext } from "react"
import { ThemeContext } from "./ThemeContext"

const Header = React.memo(()=> {
    const {state, dispatch} = useContext(ThemeContext)
    console.log("header rendered")
    return (
        <div className={state.theme=="light" ? "bg-white text-black" : "bg-gray-700 text-white"}>
            <h1>Header</h1>
            <div>
                <button className="border-2 rounded px-2 py-1"
                    onClick={()=> dispatch({type: "toggleTheme"})}
                >Toggle</button>
            </div>
        </div>
    )
})

export default Header