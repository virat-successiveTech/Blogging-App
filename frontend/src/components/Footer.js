"use client";

export default function Footer() {
  return (
    <footer
      style={{
        marginTop: "40px",
        padding: "20px",
        textAlign: "center",
        background: "linear-gradient(90deg, #4a90e2, #357abd)", // blue gradient
        color: "#fff",
        fontSize: "15px",
        boxShadow: "0 -2px 6px rgba(0,0,0,0.2)",
      }}
    >
      <p style={{ margin: 0, opacity: 0.9 }}>
        © {new Date().getFullYear()} Blog App. All rights reserved. |{" "}
        <a
          href="https://example.com"
          target="_blank"
          rel="noopener noreferrer"
          style={{ color: "#ffd700", textDecoration: "none", margin: "0 5px" }}
        >
          Privacy Policy
        </a>
        |{" "}
        <a
          href="https://example.com"
          target="_blank"
          rel="noopener noreferrer"
          style={{ color: "#ffd700", textDecoration: "none", margin: "0 5px" }}
        >
          Terms of Service
        </a>
        |{" "}
        <a
          href="#about-container" style={{ color: "#ffd700", textDecoration: "none", margin: "0 5px" }}
        >
          About Us
        </a>
      </p>
    </footer>
  );
}
