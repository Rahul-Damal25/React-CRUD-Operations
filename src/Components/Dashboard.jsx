import { Outlet } from "react-router-dom";
import Sidebar from "./sidebar";




function Dashboard(){
    return(
        <>

        <div style={{ display: "flex", minHeight: "100vh",minWidth:'100vw',background: "#f4f5f7"}}>
            <Sidebar/>

            <div style={{height:'100vh',width:'100vw'}}>
                <Outlet/>
            </div>

           

           
        </div>
        
        </>
    )
}
export default Dashboard;