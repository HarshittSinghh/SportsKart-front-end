import React from "react";
import { Link } from "react-router-dom";
import "./style.css";
import video from "./IMG/video.mp4";
import football from "./IMG/football.jpg";
import tennis from "./IMG/tennis.jpg";
import swimming from "./IMG/swimming.jpg";
import golf from "./IMG/golf.jpg";
import formulaOne from "./IMG/formula one.jpg";
import basketball from "./IMG/basketball.jpg";
import image40 from "./IMG/asset 40.jpg";
import zuno from "./IMG/zuno.png";
import jetBrains from "./IMG/jetBrains.png";
import devfolio from "./IMG/devfolio.png";
import prepbytes from "./IMG/prepbytes.png";

const sports = [
  { name: "Football", tag: "THE BEAUTIFUL GAME", image: football, number: "01" },
  { name: "Tennis", tag: "OWN THE COURT", image: tennis, number: "02" },
  { name: "Swimming", tag: "FIND YOUR FLOW", image: swimming, number: "03" },
  { name: "Golf", tag: "PLAY THE LONG GAME", image: golf, number: "04" },
  { name: "Motorsport", tag: "BUILT FOR SPEED", image: formulaOne, number: "05" },
  { name: "Basketball", tag: "TAKE IT HIGHER", image: basketball, number: "06" },
];

function Home() {
  return (
    <main>
      <section className="hero">
        <video className="hero-video" src={video} autoPlay muted loop playsInline aria-label="Athletes in action" />
        <div className="hero-shade" />
        <div className="hero-content">
          <p className="eyebrow"><span className="live-dot" /> MADE FOR THE MOMENT</p>
          <h1>Find your<br /><span>next gear.</span></h1>
          <p className="hero-copy">The kit, the community, the feeling. Everything you need to show up and play your way.</p>
          <div className="hero-actions"><Link className="button button-lime" to="/shop">Explore the shop <span>↗</span></Link><a className="hero-text-link" href="#sports">Find your sport <span>↓</span></a></div>
        </div>
        <div className="hero-note"><span>01 / 06</span><span>BUILT AROUND YOUR GAME</span></div>
        <div className="hero-side-label">PLAY YOUR WAY · PLAY YOUR WAY ·</div>
      </section>

      <section className="trust-strip" aria-label="Shopping benefits">
        <span><b>01</b> Gear for every game</span><i />
        <span><b>02</b> Made for real movement</span><i />
        <span><b>03</b> Your community, your rules</span>
      </section>

      <section className="sports-section" id="sports">
        <div className="section-heading">
          <div><p className="eyebrow">PICK YOUR PLAYGROUND</p><h2>Whatever moves you.</h2></div>
          <Link className="under-link" to="/shop">Shop all gear <span>↗</span></Link>
        </div>
        <div className="sports-grid">
          {sports.map((sport) => <Link className="sport-card" to="/shop" key={sport.name}>
            <img src={sport.image} alt={`${sport.name} in action`} loading="lazy" />
            <span className="sport-number">{sport.number}</span><span className="sport-arrow">↗</span>
            <div className="sport-caption"><span>{sport.tag}</span><h3>{sport.name}</h3></div>
          </Link>)}
        </div>
      </section>

      <section className="feature-banner" style={{ "--feature-image": `url("${image40}")` }}>
        <div className="feature-content"><p className="eyebrow">MORE THAN A STORE</p><h2>Good things happen<br />when we play.</h2><p>Meet your people, find your next challenge, and make room for more of what you love.</p><Link className="button button-lime" to="/signup">Come play with us <span>↗</span></Link></div>
        <span className="feature-stamp">ALL IN.<br />ALL PLAY.</span>
      </section>

      <section className="partners-section"><div><p className="eyebrow">GOOD COMPANY</p><h2>Better, together.</h2></div><div className="partner-logos"><img src={zuno} alt="Zuno" loading="lazy" /><img src={jetBrains} alt="JetBrains" loading="lazy" /><img src={devfolio} alt="Devfolio" loading="lazy" /><img src={prepbytes} alt="Prepbytes" loading="lazy" /></div></section>
      <footer className="site-footer"><Link className="brand footer-brand" to="/"><span className="brand-mark">S</span><span>SPORTS<span className="brand-accent">KART</span><small>GEAR UP. GET OUT.</small></span></Link><p>Find your next gear. Find your people.</p><span>© 2026 SportsKart</span></footer>
    </main>
  );
}

export default Home;
