import { useState } from "react";
import "./login.css";
import { useAuth } from "../../contexts/AuthContext";
import { useNavigate } from "react-router-dom";
import googleLogo from "../../images/google.png";
import OIP from "../../images/OIP.jpg";
import { LoginSocialGoogle } from "reactjs-social-login";
const Login = () => {
  const [username, setUsername] = useState<string>("");
  const [password, setPassword] = useState<string>("");
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleLogin = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    login();
    navigate("/homepage");
  };

  return (
    <div className="login-container">
       <img src={OIP} alt="Login Banner" className="login-banner" />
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
          <LoginSocialGoogle
            client_id="938210248249-c319lva8rqveutk3v2gkannub5phcg6b.apps.googleusercontent.com"
            access_type="offline"
            onResolve={({ provider, data }) => {
              console.log("Google login success:", provider, data);
              login();
              navigate("/homepage");
            }}
            onReject={(err) => {
              console.error("Google login failed:", err);
            }}
          >
            <button type="button" className="google-btn">
              <img src={googleLogo} alt="Google" />
              Continue with Google
            </button>
          </LoginSocialGoogle>
        </div>
      </div>
    </div>
  );
};

export default Login;