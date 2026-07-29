import { useContext } from "react"
import { SettingsContext, UserContext } from "./Context"

function Profile() {
    const user = useContext(UserContext)
    const {settings, setSettings} = useContext(SettingsContext)

    return (
        <div className="p-2 border-2 border-emerald-500">
            <h3 className="font-bold">User Profile Section</h3> 
            {/* User Part */}
            <div className="bg-blue-300">
                <h2>------ Here are User Data:</h2>
                <div>Name: {user.name}</div>
                <div>Role: {user.role}</div>
            </div>

            {/* Settings Part */}
            <div className="bg-emerald-300">
                <div>
                    <h2>------ Here are Settings Data:</h2>
                    <span>Theme: {settings.theme}</span> -- 
                    <span>House: {settings.house}</span> -- 
                    <span>Moto: {settings.moto}</span>
                </div>
                <div className="p-2">
                    <h2>------ Change Settings Data:</h2>
                    <form>
                        <input type="text" className="bg-gray-300 mx-2" placeholder="theme" onKeyUp={(e)=> {
                            setSettings({...settings, theme: e.target.value})
                        }} />
                        <input type="text" className="bg-gray-300 mx-2" placeholder="house" onKeyUp={(e)=> {
                            setSettings({...settings, house: e.target.value})
                        }} />
                        <input type="text" className="bg-gray-300 mx-2" placeholder="moto" onKeyUp={(e)=> {
                            setSettings({...settings, moto: e.target.value})
                        }} />
                    </form>
                </div>
            </div>
        </div>
    )
}

export default Profile