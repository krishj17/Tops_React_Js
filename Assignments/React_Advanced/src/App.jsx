import { Route, Routes } from "react-router"
import Navbar from "./components/Navbar"
import Session1Page from "./components/session_1/Session1Page"
import Session2Page from "./components/session_2/Session2Page"
import Session3Page from "./components/session_3/Session3Page"
import Session4Page from "./components/session_4/Session4Page"
import Session5Page from "./components/session_5/Session5Page"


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
        </Routes>
        </>
    )
}

export default App
