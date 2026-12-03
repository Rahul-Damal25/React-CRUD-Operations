import { Outlet } from "react-router-dom";
import Sidebar from "./sidebar";


function Dashboard(){
    return(
        <>

        <div style={{ display: "flex", minHeight: "100vh",background: "#f4f5f7"}}>
            <Sidebar/>

            <div style={{flex:'1',padding:'30px',minWidth:'0'}}>
                <Outlet/>
            </div>
        </div>
        
        </>
    )
}
export default Dashboard;