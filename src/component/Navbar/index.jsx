import React from "react";
import { Link, useNavigate } from "react-router-dom";
import "./styles.css";
function Navbar({ user, onLogout }) {
  const navigate = useNavigate();
  const handleLogout = () => {
    const isConfirmed = window.confirm("Are you sure you want to log out?")
    if(isConfirmed){
      onLogout();
      navigate('/login');
    }
  };
  return (
    <nav className="navbar">
      <ul className="nav-links">
        {user && (
          <>
            <li><Link to="/">Home</Link></li>
            <li><Link to="/posts">Posts</Link></li>
            <li><Link to="/about">About</Link></li>
          </>
        )}
        {user ? (
          <li>
            <span onClick={handleLogout} style={{ cursor: "pointer"}}>
              Log out
            </span>
          </li>
        ) : (
          <li><Link to="/login">Login</Link></li>
        )}
      </ul>
    </nav>
  );
}
export default Navbar;


