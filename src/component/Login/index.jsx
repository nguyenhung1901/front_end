import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

function Login({ onLogin }) {
  const [creds, setCreds] = useState({ username: "", password: "" });
  const navigate = useNavigate();

  const handleLogin = () => {
    if (creds.username === "admin" && creds.password === "123") {
      onLogin({ username: creds.username });
      navigate("/"); 
    } else {
      alert("Username or password invalid!");
    }
  };

  return (
    <div style={{ padding: 30 }}>
      <h2>Login</h2>
      <div style={{ marginBottom: 10 }}>
        <label>Username:</label>
        <br />
        <input
          type="text"
          value={creds.username}
          onChange={(e) =>
            setCreds({ ...creds, username: e.target.value })
          }
        />
      </div>
      <div style={{ marginBottom: 10 }}>
        <label>Password:</label>
        <br />
        <input
          type="password"
          value={creds.password}
          onChange={(e) =>
            setCreds({ ...creds, password: e.target.value })
          }
        />
      </div>
      <button onClick={handleLogin}>Login:</button>
    </div>
  );
}

export default Login;
