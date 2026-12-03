import { useContext, useState } from "react";
import { myContext } from "../../Store/Store";
import { useNavigate } from "react-router-dom";
import { Form } from "react-bootstrap";
import Button from 'react-bootstrap/Button';
import "./SignIn.css"

function Signin() {
  const { setLogin, setAdmin } = useContext(myContext);

  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  function login(e) {
    e.preventDefault();

    if (email === "" || password === "") {
      alert("Please enter email and password");
      return;
    }

    setAdmin({
      email: "email",
      password: "password",
    });
    setLogin(true);
    navigate("/home");
  }

  return(
    <div className="signin-container">

      <div className="signin-card">

        <div className="top-line"></div>

        <h2>SIGN IN</h2>

        <p className="signin-subtitle">
          Enter your credentials to access your account
        </p>

        <form onSubmit={login}>

          <div className="form-group">
            <label>Email</label>

            <input
              type="email"
              placeholder="Enter your email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
          </div>

          <div className="form-group">
            <label>Password</label>

            <input
              type="password"
              placeholder="Enter your password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
          </div>

          <button type="submit">
            SIGN IN
          </button>

          <div className="forgot-password">
            Forgot your password?
            <span> Reset Password</span>
          </div>

        </form>

      </div>

    </div>
  )
  
}
export default Signin;
