import React, { useState } from "react";
import axios from "axios";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faUser, faEnvelope, faKey } from "@fortawesome/free-solid-svg-icons";
import { useNavigate, Link } from "react-router-dom";

function Signup() {
  const navigate = useNavigate();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  async function submit(e) {
    e.preventDefault();
    try {
      const res = await axios.post("http://localhost:8000/signup", { name, email, password });
      if (res.data === "exist") alert("User already exists");
      else if (res.data === "notexist") {
        window.alert("Successfully created account!");
        navigate("/login", { state: { id: name } });
      }
    } catch (error) {
      console.error(error);
      alert("An error occurred. Please try again.");
    }
  }

  return <main className="auth-page">
    <section className="auth-card" aria-labelledby="signup-title">
      <div className="auth-heading"><span className="auth-mark">S</span><p className="eyebrow">YOUR NEXT CHAPTER</p><h1 id="signup-title">Come play.</h1><p>Create your account and find your people.</p></div>
      <form className="auth-form" onSubmit={submit}>
        <label className="auth-field"><span>Your name</span><div className="auth-input-wrap"><FontAwesomeIcon icon={faUser} aria-hidden="true" /><input type="text" id="name" name="name" autoComplete="name" placeholder="Alex Morgan" value={name} onChange={(e) => setName(e.target.value)} required /></div></label>
        <label className="auth-field"><span>Email address</span><div className="auth-input-wrap"><FontAwesomeIcon icon={faEnvelope} aria-hidden="true" /><input type="email" id="email" name="email" autoComplete="email" placeholder="you@example.com" value={email} onChange={(e) => setEmail(e.target.value)} required /></div></label>
        <label className="auth-field"><span>Password</span><div className="auth-input-wrap"><FontAwesomeIcon icon={faKey} aria-hidden="true" /><input type="password" id="password" name="password" autoComplete="new-password" placeholder="Create a password" value={password} onChange={(e) => setPassword(e.target.value)} required /></div></label>
        <button className="auth-submit" type="submit">Create account <span>↗</span></button>
        <p className="auth-switch">Already a member? <Link to="/login">Sign in</Link></p>
      </form>
    </section>
    <footer className="auth-footer">© 2026 SportsKart · Gear up. Get out.</footer>
  </main>;
}

export default Signup;
