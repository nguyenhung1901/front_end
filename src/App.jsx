import React, { useState } from "react";
import { BrowserRouter as Router, Routes, Route, Navigate, Outlet } from "react-router-dom";
import Navbar from "./component/Navbar";
import Home from "./component/Home";
import About from "./component/About";
import {Posts, Post, PostLists, CreatePost} from "./component/Posts";
import Login from "./component/Login";
import Register from "./component/Register"
import "./App.css"

function ProtectedRoute({ user }) {
  if (!user) {
    return <Navigate to="/login" replace />;
  }
  return <Outlet />; 
}

function App() {
  const [user, setUser] = useState(null); 
  return (
    <Router>
      <Navbar user={user} onLogout={() => setUser(null)} />
      <main>
      <div style={{ marginTop: "50px" }}>
        <Routes>
          <Route path="/login" element={<Login onLogin={setUser} />} />
          <Route path="/register" element={<Register />} />
          <Route element={<ProtectedRoute user={user} />}>
            <Route path="/" element={<Home />} />
            <Route path="/posts" element={<Posts />}>
              <Route index element={<PostLists />} />
              <Route path=":slug" element={<Post />} />
            </Route>
            <Route path="/create-post" element={<CreatePost />} />
            <Route path="/about" element={<About />} />
          </Route>
        </Routes>
      </div>
      </main>
    </Router>
  );
}

export default App;
