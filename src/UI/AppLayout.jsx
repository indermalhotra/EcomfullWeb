import { Outlet } from "react-router-dom";
import MainNavigation from "./navigation/MainNavigation";

function AppLayout() {
    return (
        <div className="w-full">
            <MainNavigation/>
            <Outlet/>
        </div>
    )
}

export default AppLayout
