"use client";
import "./about.css";

export default function About() {
  return (
    <div className="about-container" id="about-container" >
      <section className="about-hero">
        <h1>About Our Blog</h1>
        <p>Sharing stories, knowledge, and inspiration with the world 🌍</p>
      </section>

      <section className="about-content">
        <div className="about-card">
          <h2>Our Mission</h2>
          <p>
            We aim to build a platform where people can share their thoughts,
            learn new ideas, and connect with like-minded individuals.  
            Every post is a step towards creating a better, informed, and inspired community.
          </p>
        </div>

        <div className="about-card">
          <h2>Why We Exist</h2>
          <p>
            In a world full of noise, we want to provide a space for genuine
            stories, meaningful content, and fresh perspectives.  
            Whether you are here to write or read, you are part of our journey.
          </p>
        </div>

        <div className="about-card">
          <h2>Meet the Team</h2>
          <p>
            Behind this blog is a passionate group of developers, writers, and
            dreamers. Together, we strive to make this platform welcoming,
            insightful, and fun ✨.
          </p>
        </div>
      </section>

     
    </div>
  );
}
