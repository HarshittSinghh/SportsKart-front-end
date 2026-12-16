import React, { useState } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faEnvelope, faKey } from "@fortawesome/free-solid-svg-icons";
import axios from "axios";
import { useNavigate, Link } from "react-router-dom";

function Login() {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  async function submit(e) {
    e.preventDefault();
    try {
      const res = await axios.post("http://localhost:8000/", { email, password });
      if (res.data === "success") navigate("/profile", { state: { id: email } });
      else if (res.data === "notexist") { alert("User not found. Please sign up."); navigate("/signup"); }
      else if (res.data === "invalidpassword") alert("Wrong password. Please try again.");
      else alert("An error occurred. Please try again later.");
    } catch (error) {
      console.error(error);
      alert("Unable to sign in right now. Please try again later.");
    }
  }

  return <main className="auth-page">
    <section className="auth-card" aria-labelledby="login-title">
      <div className="auth-heading"><span className="auth-mark">S</span><p className="eyebrow">WELCOME BACK</p><h1 id="login-title">Good to see you.</h1><p>Sign in and get back to what moves you.</p></div>
      <form className="auth-form" onSubmit={submit}>
        <label className="auth-field"><span>Email address</span><div className="auth-input-wrap"><FontAwesomeIcon icon={faEnvelope} aria-hidden="true" /><input type="email" autoComplete="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="you@example.com" required /></div></label>
        <label className="auth-field"><span>Password</span><div className="auth-input-wrap"><FontAwesomeIcon icon={faKey} aria-hidden="true" /><input type="password" autoComplete="current-password" value={password} onChange={(e) => setPassword(e.target.value)} placeholder="Enter your password" required /></div></label>
        <button className="auth-submit" type="submit">Sign in <span>↗</span></button>
        <p className="auth-switch">New to SportsKart? <Link to="/signup">Create an account</Link></p>
      </form>
    </section>
    <footer className="auth-footer">© 2026 SportsKart · Gear up. Get out.</footer>
  </main>;
}

export default Login;
