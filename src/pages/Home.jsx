import { useContext } from "react";
import { myContext } from "../../Store/Store";
import { PiStudent } from "react-icons/pi";
import { FaDollarSign } from "react-icons/fa";
import { MdPersonOutline } from "react-icons/md";
import { FaRegBookmark } from "react-icons/fa";
import { GoBell } from "react-icons/go";
import "./Home.css";

function Home() {
  const { student } = useContext(myContext);

  const dashboardData = [
    {
      id: 1,
      title: "Students",
      count: student.length,
      icon: <PiStudent />,
      color: "student-card",
    },
    {
      id: 2,
      title: "Course",
      count: 13,
      icon: <FaRegBookmark />,
      color: "course-card",
    },
    {
      id: 3,
      title: "Payments",
      count: "INR 554 423",
      icon: <FaDollarSign />,
      color: "payment-card",
    },
    {
      id: 4,
      title: "Users",
      count: 3,
      icon: <MdPersonOutline />,
      color: "user-card",
    },
  ];

  return (
    <>
     
       <div className="home-container">
        <div className="home-header">
          <div className="search-box">
            <input type="text" placeholder="Search..." />
            <span>⌕</span>
          </div>
          <span className="notification">
            <GoBell />
          </span>
        </div>

        <div className="dashboard-cards">
          {dashboardData.map((item) => {
            return (
              <>
                <div className={`dashboard-card ${item.color}`} key={item.id}>
                  <div className="card-icon">{item.icon}</div>
                  <p>{item.title}</p>

                  <h2>{item.count}</h2>
                </div>
              </>
            );
          })}
        </div>
      </div>
     
    </>
  );
}
export default Home;
