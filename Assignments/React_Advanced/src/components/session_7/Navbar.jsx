import { useState } from "react";
import Right from "./Right";
import { ThemeContext } from "./ThemeContext";

export default function Navbar() {
    const [theme, setTheme] = useState("light");

    return (
        <div className={theme=="light" ? "bg-white text-black" : "bg-gray-700 text-white"}>
            <ThemeContext.Provider value={{theme, setTheme}}>
                <Right />
            </ThemeContext.Provider>
        </div>
    )
}
