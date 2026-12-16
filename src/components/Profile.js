import React from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import "./style.css";

function ProfileCard() {
  const location = useLocation();
  const navigate = useNavigate();
  const name = location.state?.id || "Sports fan";
  const hasSession = Boolean(location.state?.id);

  return <main className="profile-page">
    <section className="profile-card-container">
      <div className="profile-avatar" aria-hidden="true">{name.slice(0, 1).toUpperCase()}</div>
      <p className="eyebrow">YOUR SPORTSKART SPACE</p>
      <h1 className="bold-text">Hey, {name}!</h1>
      <p className="normal-text">{hasSession ? "Your next great session starts here." : "Your place for the gear and games you love."}</p>
      <div className="profile-stats"><span><b>01</b> YOUR GAME</span><span><b>∞</b> NEXT ADVENTURE</span></div>
      <Link className="button button-lime" to="/shop">Explore the shop <span>↗</span></Link>
      {hasSession ? <button className="logout-button" onClick={() => navigate("/login")}>Sign out</button> : <p className="profile-signin">Already a member? <Link to="/login">Sign in</Link></p>}
    </section>
  </main>;
}

export default ProfileCard;
