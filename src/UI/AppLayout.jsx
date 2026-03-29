import { Outlet } from "react-router-dom";
import TopNav from "./TopNav";

function AppLayout() {
    return (
        <div className="w-full">
            <TopNav/>
            <Outlet/>
        </div>
    )
}

export default AppLayout
