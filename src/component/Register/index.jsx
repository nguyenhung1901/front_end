import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

function Register() {
  const [creds, setCreds] = useState({ username: "", password: "" });
  const navigate = useNavigate();

  const handleRegister = async () => {
    try {
      const res = await fetch("http://localhost:3000/api/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(creds)
      });

      const data = await res.json();

      if (!res.ok) {
        alert(data.msg);
        return;
      }

      alert("Registration successful! You can now login.");
      navigate("/login");
    } catch (err) {
      console.error(err);
      alert("Registration error");
    }
  };

  return (
    <div style={{ padding: 30 }}>
      <h2>Register</h2>
      <div style={{ marginBottom: 10 }}>
        <label>Username:</label>
        <br />
        <input
          type="text"
          value={creds.username}
          onChange={(e) => setCreds({ ...creds, username: e.target.value })}
        />
      </div>
      <div style={{ marginBottom: 10 }}>
        <label>Password:</label>
        <br />
        <input
          type="password"
          value={creds.password}
          onChange={(e) => setCreds({ ...creds, password: e.target.value })}
        />
      </div>
      <button onClick={handleRegister}>Register</button>
    </div>
  );
}

export default Register;