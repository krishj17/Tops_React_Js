import Navbar from "./Navbar"
import { SettingsContext, UserContext } from "./Context"
import { useState } from "react"

const user = {  // User obj here static, but in real apps dynamic.
    name: "Adam Hull",
    role: "Rider",
}

// const settings = 
function Header() {
    
    const [settings, setSettings] = useState({ // useState with default data.
        theme: "battle of gullet",
        house: "valeryon",
        moto: "n/a"
    });

    return (
        <div className="p-2 border-2 border-amber-500 m-1">
            <h3 className="font-bold">Header Section</h3>
            <UserContext value={user}> {/* Context provider block. Every component inside this block can access and view user obj. */}
                <SettingsContext value={{settings, setSettings}}> {/* Example of useContext with useState for dynamic changes by component to context.*/}
                    <Navbar />
                </SettingsContext>
            </UserContext>
        </div>
    )
}

export default Header