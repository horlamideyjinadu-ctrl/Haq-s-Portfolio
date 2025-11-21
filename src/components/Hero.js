import React from "react";
import "./Hero.css";

export default function Hero() {
  return (
    <section className="hero">
      <div className="hero__text">
        <h1>
          Hello! I'm <span>Olamide</span>, a developer based in Nigeria.
        </h1>
        <p>
          I love building tools that are user-friendly, simple, and visually
          appealing. I'm currently studying Computer Science at Kwara State
          University and exploring cybersecurity and web development.
        </p>
        <p>
          I enjoy solving problems through code and creating things that make
          people’s lives easier. I’m currently looking for internship
          opportunities to grow as a developer.
        </p>
        <div className="hero__buttons">
          <a href="https://www.linkedin.com/in/olamide-jinadu-446625382/" className="btn primary">View LinkedIn</a>
          <a href="https://github.com/horlamideyjinadu-ctrl" className="btn secondary">View GitHub</a>
        </div>
      </div>
      <div className="hero__image">
        <img src= 'Olamide.jpg' alt="Olamide Jinadu" />
      </div>
    </section>
  );
}
