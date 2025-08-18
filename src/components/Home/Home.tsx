import { Link } from "react-router-dom";
import "./home.css";

const Home = () => {
  return (
    <div className="home-container">
      <div className="home-card">
        <h1 className="home-title">Welcome</h1>

        <Link to="/register" className="home-link">
          <button className="home-button register">Register</button>
        </Link>

        <Link to="/login" className="home-link">
          <button className="home-button login">Login</button>
        </Link>
      </div>
    </div>
  );
};

export default Home;
