import { Outlet } from "react-router-dom";
import Sidebar from "./sidebar";
import Home from "../pages/Home";


function Dashboard(){
    return(
        <>

        <div style={{ display: "flex", minHeight: "100vh",background: "#f4f5f7"}}>
            <Sidebar/>

            <div>
                <Outlet/>
            </div>

            <Home/>
        </div>
        
        </>
    )
}
export default Dashboard;