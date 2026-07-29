import { useContext } from "react"
import { userContext } from "./UserContext"
import { ThemeContext } from "./ThemeContext";

function Navbar2() {
    const user = useContext(userContext);
    const {theme, setTheme} = useContext(ThemeContext);

    return (
        <div className="w-70 flex justify-around align-middle ">
            <span>Navbar</span>
            <span>Link1</span>
            <span>User: {user.username}</span>
            <button onClick={()=>{
                theme == "light" ? setTheme("dark") : setTheme("light")
            }}>{theme == "light" ? "Light" : "dark"}</button>
        </div>
    )
}

export default Navbar2