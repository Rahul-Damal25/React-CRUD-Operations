import { useContext } from "react";
import { myContext } from "../../Store/Store";
import {  NavLink, useNavigate } from "react-router-dom";
import { FaHome } from "react-icons/fa";
import { MdOutlinePayment } from "react-icons/md";
import { MdOutlineDescription } from "react-icons/md"
import { IoStatsChartSharp } from "react-icons/io5";
import { FaArrowRightFromBracket } from "react-icons/fa6";
import "../Components/sidebar.css"


function Sidebar(){

   const {setLogin} =  useContext(myContext)

  const navigate =  useNavigate();

  function logout(){
    setLogin(false)
    navigate("/")
  }
   
    return(
        <>

        <div className="sidebar">

            <div className="admin-profile">
                
                <img src="https://images.stockcake.com/public/b/6/f/b6f47e66-5bce-4b04-a268-e3466d7710fc/blue-haired-anime-boy-stockcake.jpg" alt="admin" />
 
              <h3>Admin</h3>
              <p>Adminstrator</p>
            </div>

            <div className="sidebar-menu">

                <NavLink to={"/home"}> <FaHome style={{marginRight:'9px'}}/>Home </NavLink>
                 <NavLink to={"/students"}><MdOutlineDescription style={{marginRight:'9px'}}/> Students</NavLink>
                <NavLink to={"/"}><MdOutlinePayment style={{marginRight:'9px'}}/> Courses</NavLink>
                <NavLink to={"/"}><IoStatsChartSharp style={{marginRight:'9px'}}/>  Status</NavLink>
            </div>

            <button className="button" onClick={logout}><FaArrowRightFromBracket style={{marginRight:'9px'}}/> Logout</button>

        </div>
        
        
        </>
    )
}
export default Sidebar;