import { Route, Routes } from "react-router"
import Navbar from "./components/Navbar"
import Session1Page from "./components/session_1/Session1Page"
import Session2Page from "./components/session_2/Session2Page"
import Session3Page from "./components/session_3/Session3Page"
import Session4Page from "./components/session_4/Session4Page"
import Session5Page from "./components/session_5/Session5Page"
import Session6Page from "./components/session_6/Session6Page"
import Session7Page from "./components/session_7/Session7Page"
import Session8Page from "./components/session_8/Session8Page"
import Session9_10Page from "./components/session_9_10/Session9_10Page"
import Session11Page from "./components/session_11/Session11Page"
import Session12Page from "./components/session_12/Session12Page"
import Session13Page from "./components/session_13/Session13Page"
import Session14Page from "./components/session_14/Session14Page"
import Session15Page from "./components/session_15/Session15Page"
import Session16Page from "./components/session_16/Session16Page"
import Session17Page from "./components/session_17/Session17Page"
import Session18Page from "./components/session_18/Session18Page"
import Session19Page from "./components/session_19/Session19Page"


function App() {

    return (
        <>
        <Navbar />
        <Routes>
            <Route path="/session1" element={<Session1Page/>} />
            <Route path="/session2" element={<Session2Page/>} />
            <Route path="/session3" element={<Session3Page/>} />
            <Route path="/session4" element={<Session4Page/>} />
            <Route path="/session5" element={<Session5Page/>} />
            <Route path="/session6" element={<Session6Page/>} />
            <Route path="/session7" element={<Session7Page/>} />
            <Route path="/session8" element={<Session8Page/>} />
            <Route path="/session9-10" element={<Session9_10Page/>} />
            <Route path="/session11" element={<Session11Page/>} />
            <Route path="/session12" element={<Session12Page/>} />
            <Route path="/session13" element={<Session13Page/>} />
            <Route path="/session14" element={<Session14Page/>} />
            <Route path="/session15" element={<Session15Page/>} />
            <Route path="/session16" element={<Session16Page/>} />
            <Route path="/session17" element={<Session17Page/>} />
            <Route path="/session18" element={<Session18Page/>} />
            <Route path="/session19" element={<Session19Page/>} />
        </Routes>
        </>
    )
}

export default App
