import React, { useState } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faShoppingBag } from "@fortawesome/free-solid-svg-icons";
import "./style.css";
import football from "./IMG/football.jpg";
import basketball from "./IMG/basketball.jpg";
import tennis from "./IMG/tennis.jpg";
import swimming from "./IMG/swimming.jpg";
import golf from "./IMG/golf.jpg";
import weight from "./IMG/weight.jpeg";

const products = [
  { name: "Match-day football", category: "FOOTBALL", price: 20.99, description: "Reliable touch and control for training or match day.", image: football, tag: "BESTSELLER" },
  { name: "Court-side basketball", category: "BASKETBALL", price: 25.99, description: "A grippy, durable ball made for indoor and outdoor play.", image: basketball, tag: "FAN FAVOURITE" },
  { name: "Control tennis racket", category: "TENNIS", price: 89.99, description: "Find your rhythm with a balanced, easy-swing frame.", image: tennis, tag: "NEW SEASON" },
  { name: "Everyday swim kit", category: "SWIMMING", price: 34.99, description: "Comfortable essentials for early laps and long sessions.", image: swimming, tag: "READY TO MOVE" },
  { name: "Weekend golf set", category: "GOLF", price: 149.99, description: "Thoughtful essentials for a confident day on the course.", image: golf, tag: "PLAYER PICK" },
  { name: "Train strong set", category: "TRAINING", price: 39.99, description: "Build a routine with gear that keeps up with you.", image: weight, tag: "TRAINING" },
];

const brands = [
  { name: "All gear" },
  { name: "Nike", image: "https://cdn.simpleicons.org/nike/111111" },
  { name: "Adidas", image: "https://cdn.simpleicons.org/adidas/111111" },
  { name: "Puma", image: "https://cdn.simpleicons.org/puma/111111" },
  { name: "Reebok", image: "https://cdn.simpleicons.org/reebok/111111" },
  { name: "New Balance", image: "https://cdn.simpleicons.org/newbalance/111111" },
  { name: "Yonex", image: "https://cdn.simpleicons.org/yonex/111111" },
];

function SportsProducts() {
  const [cartCount, setCartCount] = useState(0);
  return <main className="shop-page">
    <div className="shop-heading"><div><p className="eyebrow">YOUR NEXT SESSION STARTS HERE</p><h1>Gear up.</h1><p>Good gear, better days. Find the kit for your kind of play.</p></div><span className="shop-count">{products.length} essentials to get you going</span></div>
    <div className="story-container" aria-label="Shop by brand">{brands.map((brand) => <div className="story" key={brand.name}><div className={`brand-circle${brand.name === "Yonex" ? " yonex-brand" : ""}`}>{brand.image ? <img src={brand.image} alt={`${brand.name} logo`} onError={(event) => { event.currentTarget.style.display = "none"; event.currentTarget.nextSibling.style.display = "block"; }} /> : null}<span className="brand-fallback" style={{ display: brand.image ? "none" : "block" }}>{brand.name === "All gear" ? "✳" : brand.name}</span></div><p className="username">{brand.name}</p></div>)}</div>
    <div className="products-grid">{products.map((product) => <article className="product-card" key={product.name}>
      <div className="product-image-wrap"><img src={product.image} alt={product.name} loading="lazy" /><span className="product-tag">{product.tag}</span></div>
      <div className="product-body"><span className="product-category">{product.category}</span><h2>{product.name}</h2><p>{product.description}</p><div className="product-buy"><strong>${product.price.toFixed(2)}</strong><button className="add-cart" type="button" onClick={() => setCartCount((count) => count + 1)}>Add to bag <span>＋</span></button></div></div>
    </article>)}</div>
    <div className="cart" aria-live="polite"><div className="cart-icon"><FontAwesomeIcon icon={faShoppingBag} className="icon" /><span className="cart-count">Bag · {cartCount}</span></div></div>
    <footer className="sec-7"><p>© 2026 SportsKart · Made for the moments that move you.</p></footer>
  </main>;
}

export default SportsProducts;
