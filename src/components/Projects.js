import React from "react";
import "./Projects.css";

export default function Projects() {
  const projects = [
    { title: "SnackNest Website", desc: "Brand site built for SnackNest." },
    { title: "POS System", desc: "Restaurant POS built in JavaScript." },
    { title: "Portfolio Website", desc: "This website built with React." },
  ];

  return (
    <section className="projects">
      <h2>Projects</h2>
      <p>Some of the side projects I’m currently working on:</p>
      <div className="projects__grid">
        {projects.map((p, i) => (
          <div key={i} className="project__card">
            <h3>{p.title}</h3>
            <p>{p.desc}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
