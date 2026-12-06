import { useContext } from "react";
import "./App.css";
import { myContext } from "../Store/Store";
import { Navigate, Route, Routes } from "react-router-dom";
import Signin from "./pages/SignIn";
import Dashboard from "./Components/Dashboard";
import Home from "./pages/Home";

import Studentlist from "./pages/Studentlist";

function App() {
  const { login } = useContext(myContext);
  return (
    <>
      <Routes>
        <Route
          path="/"
          element={login ? <Navigate to="/home" /> : <Signin />}
        />

        <Route path="/" element={login ? <Dashboard /> : <Navigate to="/" />}>
          <Route path="home" element={<Home />} />

          <Route path="students" element={<Studentlist />} />
        </Route>
      </Routes>
    </>
  );
}

export default App;
