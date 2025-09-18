import { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./register.css";
import OIP from "../../images/OIP.jpg"; // your image path

const Register = () => {
  const [username, setUsername] = useState("");
  const [firstname, setFirstname] = useState("");
  const [lastname, setLastname] = useState("");
  const [gender, setGender] = useState("");
  const [dob, setDob] = useState("");
  const [mail, setMail] = useState("");

  const navigate = useNavigate(); // navigation function

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log({ username, firstname, lastname, gender, dob, mail });

    navigate("/login");
  };

  return (
    <div className="register-container">
      <div className="register-card">
        <img src={OIP} alt="logo" className="register-logo" />

        <h2 className="register-title">Register</h2>

        <form onSubmit={handleSubmit} className="register-form">
          <div className="form-group">
            <label htmlFor="username">Username:</label>
            <input
              id="username"
              type="text"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="firstname">Firstname:</label>
            <input
              id="firstname"
              type="text"
              value={firstname}
              onChange={(e) => setFirstname(e.target.value)}
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="lastname">Lastname:</label>
            <input
              id="lastname"
              type="text"
              value={lastname}
              onChange={(e) => setLastname(e.target.value)}
            />
          </div>

          <div className="form-group">
            <label htmlFor="gender">Gender:</label>
            <select
              id="gender"
              value={gender}
              onChange={(e) => setGender(e.target.value)}
              required
            >
              <option value="">--Select--</option>
              <option value="male">Male</option>
              <option value="female">Female</option>
              <option value="other">Other</option>
            </select>
          </div>

          <div className="form-group">
            <label htmlFor="dob">DOB:</label>
            <input
              id="dob"
              type="date"
              value={dob}
              onChange={(e) => setDob(e.target.value)}
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="mail">Mail:</label>
            <input
              id="mail"
              type="email"
              value={mail}
              onChange={(e) => setMail(e.target.value)}
              required
            />
          </div>

          <button type="submit" className="register-submit">
            Register
          </button>
        </form>
      </div>
    </div>
  );
};

export default Register;
