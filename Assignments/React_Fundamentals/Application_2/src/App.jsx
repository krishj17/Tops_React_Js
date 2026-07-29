import { Route, Routes } from "react-router-dom";
import { Session10Page, Session11Page, Session12Page, Session2Page, Session3Page, Session4Page, Session5Page, Session6Page, Session7Page, Session8Page, Session9Page 

} from "./Components/SessionPages";
import HomePage from "./Components/Session_9/HomePage";
import DealsPage from "./Components/Session_9/DealsPage";
import CartPage from "./Components/Session_9/CartPage";
import NotFound from "./Components/Session_9/NotFound";


function App() {
    return (
        <>
            <div>
                Available routes: /session2, /session3, /session4, ...
            </div>
            <Routes>
                <Route path="/session2" element={<Session2Page/>} />
                <Route path="/session3" element={<Session3Page/>} />
                <Route path="/session4" element={<Session4Page/>} />
                <Route path="/session5" element={<Session5Page/>} />
                <Route path="/session6" element={<Session6Page/>} />
                <Route path="/session7" element={<Session7Page/>} />
                <Route path="/session8" element={<Session8Page/>} />
                <Route path="/session9" element={<Session9Page/>}>
                    <Route path="" element={<HomePage/>} />
                    <Route path="deals" element={<DealsPage/>} />
                    <Route path="cart" element={<CartPage/>} />
                </Route>
                <Route path="/session10" element={<Session10Page/>} />
                <Route path="/session11" element={<Session11Page/>} />
                <Route path="/session12" element={<Session12Page/>} />

                <Route path="*" element={<NotFound/>} />
            </Routes>
        </>
    );
}

export default App;
