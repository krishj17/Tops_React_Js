import { useContext } from "react"
import { ThemeContext } from "./ThemeContext"

export default function PostCard() {
    const {theme, setTheme} = useContext(ThemeContext);

    return (
        <div>
            <button onClick={()=> setTheme((theme=="light"? "dark" : "light"))} className="px-2 py-1 bg-blue-300">
                {theme=="light" ? "Dark" : "Light"}    
            </button>     
            <div>some data...</div>
            <div>hello world</div>
        </div>
    )
}
