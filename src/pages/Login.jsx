import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import "./Movies.css";

const Login = () => {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  const handleLogin = (e) => {
    e.preventDefault();
    if (username && password) {
      alert(`Logged in as ${username}`);
      navigate("/home");
    } else {
      alert("Please enter username and password");
    }
  };

  return (
    <div className="d-flex justify-content-center align-items-center vh-100 bg-dark">
      <div
        className="card shadow p-4"
        style={{ width: "400px", borderRadius: "12px" }}
      >
        <h2 className="text-center mb-4">Login</h2>

        <form onSubmit={handleLogin}>
          <div className="mb-3">
            <input
              type="text"
              className="form-control"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              placeholder="Enter your username"
              required
            />
          </div>

          <div className="mb-3">
            <input
              type="password"  className="form-control" value={password} onChange={(e) => setPassword(e.target.value)}
             placeholder="Enter your password"
              required
            />
      </div>

       <div className="mb-3 text-end">
            <Link to="/forgot-password" className="text-decoration-none">
              Forgot Password?            </Link>
      </div>

          <div className="d-grid gap-2">
      <button type="submit" className="btn btn-primary">
              Login
          </button>
                    <Link to="/Signup" className="btn btn-outline-dark">
          Signup
        </Link>
                  </div>
    </form>
              </div>
</div>
  );
};

export default Login;
