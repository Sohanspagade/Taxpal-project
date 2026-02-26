// App.js
import React, { useState } from "react";
import { BrowserRouter as Router, Routes, Route, Link, useNavigate } from "react-router-dom";
import "./App.css";

function LoginPage() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  const handleLogin = (e) => {
    e.preventDefault();
    console.log("Logging in with:", { username, password });
    // Add API call here
    navigate("/dashboard");
  };

  return (
    <div className="container">
      <h2>TaxPal</h2>
      <form onSubmit={handleLogin} className="form">
        <input
          type="text"
          placeholder="Enter your username"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
          required
        />
        <input
          type="password"
          placeholder="Enter your password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
        />
        <button type="submit">Sign In</button>
      </form>
      <p>
        Don’t have an account? <Link to="/signup">Sign up</Link>
      </p>
    </div>
  );
}

function SignupPage() {
  const [form, setForm] = useState({
    username: "",
    password: "",
    fullName: "",
    email: "",
    country: "",
    income: ""
  });
  const navigate = useNavigate();

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSignup = (e) => {
    e.preventDefault();
    console.log("Registering with:", form);
    // Add API call here
    navigate("/login");
  };

  return (
    <div className="container">
      <h2>Create an Account</h2>
      <form onSubmit={handleSignup} className="form">
        <input type="text" name="username" placeholder="Choose a username" onChange={handleChange} required />
        <input type="password" name="password" placeholder="Choose a password" onChange={handleChange} required />
        <input type="text" name="fullName" placeholder="Enter your full name" onChange={handleChange} required />
        <input type="email" name="email" placeholder="Enter your email" onChange={handleChange} required />
        <input type="text" name="country" placeholder="Select your country" onChange={handleChange} required />
        <input type="text" name="income" placeholder="Select your income bracket (Optional)" onChange={handleChange} />
        <button type="submit">Create Account</button>
      </form>
      <p>
        Already have an account? <Link to="/login">Sign in</Link>
      </p>
    </div>
  );
}

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/login" element={<LoginPage />} />
        <Route path="/signup" element={<SignupPage />} />
        <Route path="*" element={<LoginPage />} />
      </Routes>
    </Router>
  );
}

export default App;
