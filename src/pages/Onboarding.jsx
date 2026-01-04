import React, { useState } from "react";
import "../style/onboarding.css";

import slide1 from "../assets/call.png";
import { useNavigate } from "react-router-dom";

const slides = [
  {
    image: slide1,
    title: "Don't understand or can't explain?",
    description: "The Morago app will help, just choose your translator",
  },
  {
    image: slide1,
    title: "From hospital to realtor",
    description: "Choose from various topics — from puden-san to hospital",
  },
  {
    image: slide1,
    title: "First call on us",
    description: "Call and pay only for the minutes you actually used",
  },
];
export default function Onboarding() {
  const [index, setIndex] = useState(0);
  const navigate = useNavigate();

  const nextSlide = () => {
    setIndex((prev) => (prev + 1) % slides.length);
  };

  return (
    <div className="onboarding">
      <div
        className="slide"
        style={{ backgroundImage: `url(${slides[index].image})` }}
      >
        <div className="overlay" />

        <button className="skip" onClick={nextSlide}>
          Skip
        </button>

        <div className="content">
          <h2>{slides[index].title}</h2>
          <p>{slides[index].description}</p>

          <div className="dots">
            {slides.map((_, i) => (
              <span key={i} className={`dot ${i === index ? "active" : ""}`} />
            ))}
          </div>

          <button className="btn primary" onClick={() => navigate("/login")}>
            Log in
          </button>
          <button
            className="btn secondary"
            onClick={() => navigate("/register")}
          >
            Sign up
          </button>

          <p className="translator">I am a translator</p>
        </div>
      </div>
    </div>
  );
}
