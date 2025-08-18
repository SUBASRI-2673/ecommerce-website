import { useState } from "react";
import "./login.css";
import { useAuth } from "../../contexts/AuthContext";
import { useNavigate } from "react-router-dom";
import googleLogo from "../../images/google.png";
import facebookLogo from "../../images/facebook.png";

const Login = () => {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleLogin = (e) => {
    e.preventDefault();
    login();
    navigate("/homepage");
  };

  return (
    <div className="login-container">
      <h2>Login</h2>
      <form onSubmit={handleLogin}>
        <input
          type="text"
          placeholder="Username or Phone Number"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
          required
        />
        <input
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
        />
        <button type="submit">Login</button>
      </form>

      <div className="social-login">
        <p>-------or continue with-------</p>
        <div className="social-buttons">
          <button className="google-btn">
            <img src={googleLogo} alt="Google" />
            Continue with Google
          </button>
          <button className="facebook-btn">
            <img src={facebookLogo} alt="Facebook" />
            Continue with Facebook
          </button>
        </div>
      </div>
    </div>
  );
};
export default Login;
