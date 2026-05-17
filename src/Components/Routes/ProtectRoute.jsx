import { Navigate, Outlet } from "react-router";
import PrivateNavbar from "../Navbar/PrivateNavbar";
import Sidebar from "../Navbar/Sidebar";

export default function ProtectRoute() {
    const token = localStorage.getItem("token");

    if(!token) return <Navigate to="/login" />;
    return <div>
        <PrivateNavbar />
        <div>
            <Sidebar />
            <Outlet />
        </div>
    </div>  
}