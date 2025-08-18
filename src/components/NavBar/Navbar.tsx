import { useState } from "react";
import "./navbar.css";
import { Link } from "react-router-dom";
import { useAuth } from "../../contexts/AuthContext";

const Navbar = () => {
  const { isLoggedIn, logout } = useAuth();
  const [showDropdown, setShowDropdown] = useState(false);

  function handleShowDropdown() {
    setShowDropdown((prev) => !prev);
  }
  function handleLogout() {
    window.alert("Logout succesful");
    logout();

    setShowDropdown(false);
  }

  function handleCloseDropdown() {
    setShowDropdown(false);
  }
  return (
    <div className="navbar">
      <div className="navbar-left">
        <h2>TerraFinn Technologies</h2>
      </div>
      <div className="navbar-center">
        {isLoggedIn ? (
          <Link to="/homepage" className="nav-link">
            Home
          </Link>
        ) : (
          <Link to="/" className="nav-link">
            Home
          </Link>
        )}
        <Link to="/about" className="nav-link">
          About Us
        </Link>
        <Link to="/help" className="nav-link">
          Help
        </Link>
      </div>
      <div className="navbar-right">
        <div className="dropdown-container">
          <button className="settings-button" onClick={handleShowDropdown}>
            Settings
            <span className={`dropdown-arrow ${showDropdown ? "open" : ""}`}>
              ▼
            </span>
          </button>
          {showDropdown && (
            <div className="dropdown-menu">
              {isLoggedIn ? (
                <>
                  <Link
                    to="/profile"
                    className="dropdown-item"
                    onClick={handleCloseDropdown}
                  >
                    Profile
                  </Link>
                  <Link
                    to="/account"
                    className="dropdown-item"
                    onClick={handleCloseDropdown}
                  >
                    Account
                  </Link>
                  <div className="dropdown-divider"></div>
                  <Link
                    to="/login"
                    className="dropdown-item logout"
                    onClick={handleLogout}
                  >
                    Logout
                  </Link>
                </>
              ) : (
                <Link
                  to="/login"
                  className="dropdown-item login"
                  onClick={handleCloseDropdown}
                >
                  Login
                </Link>
              )}
            </div>
          )}
          {showDropdown && (
            <div
              className="dropdown-overlay"
              onClick={handleCloseDropdown}
            ></div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Navbar;
