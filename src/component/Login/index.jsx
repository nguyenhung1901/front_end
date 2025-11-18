import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

function Login({ onLogin }) {
  const [creds, setCreds] = useState({ username: "", password: "" });
  const navigate = useNavigate();

  const handleLogin = async () => {
    try {
      const res = await fetch("http://localhost:3000/api/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(creds)
      });

      const data = await res.json();

      if (!res.ok) {
        alert(data.msg);
        return;
      }

      onLogin({ username: data.username, role: data.role });
      navigate("/");

    } catch (err) {
      alert("Login error");
      console.error(err);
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
      <button onClick={handleLogin}>Login</button>
      <div style={{ marginTop: 10 }}>
        <span>Don't have an account? </span>
        <button onClick={() => navigate("/register")}>Register</button>
      </div>
    </div>
  );
}

export default Login;

