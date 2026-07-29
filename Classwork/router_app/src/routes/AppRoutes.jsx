import { Route, Routes } from "react-router-dom"

import Home from "../pages/Home";
import Login from "../pages/Login";
import Services from "../pages/Services";
import Dashboard from "../pages/Dashboard";
import Settings from "../pages/Settings";
import MainLayout from "../layouts/MainLayout";
import AdminLayout from "../layouts/AdminLayout";

function AppRoutes() {

    return (

        <Routes>
            <Route element={<MainLayout/>}>
                <Route path="/" element={<Home/>} />
                <Route path="/services" element={<Services/>} />
                <Route path="/login" element={<Login/>} />
            </Route>

            {/* Example of using different layout as well as nested routes below: */}
            <Route path="/admin" element={<AdminLayout/>} >  {/* /admin/ -> parent route */}
                <Route path="" element={<Dashboard/>} /> {/* here as the path is empty it defaults to parent route /admin */}
                <Route path="settings" element={<Settings/>} />
            </Route>
        </Routes>
    )
}

export default AppRoutes