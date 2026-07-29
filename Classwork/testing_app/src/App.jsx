import Header from "./Components/useContext_hook/Header"
import Fruites from "./Components/useState_hook/Fruites"


function App() {

    return (
        <div className="p-2">
            <fieldset className="border-2 my-2">
                <legend className="px-1.5 font-bold">useState Hook Example</legend>
                <Fruites />
            </fieldset>

            <fieldset className="border-2 my-2">
                <legend className="px-1.5 font-bold">useContext Hook Example</legend>
                <Header />
            </fieldset>
            
        </div>
    )
}

export default App
