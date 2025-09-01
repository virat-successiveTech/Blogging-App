"use client";
import { useState, useContext } from "react";
import { AuthContext } from "../../../context/AuthContext";
import { useRouter } from "next/navigation";

export default function LoginPage() {
  const { login } = useContext(AuthContext);
  const router = useRouter();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState(null);

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await login(email, password);
      router.push("/"); // go to home after login
    } catch (err) {
      setError(err.response?.data?.error?.message || "Login failed");
    }
  };

  return (
    <div
      style={{
        maxWidth: "400px",
        margin: "3rem auto",
        padding: "2rem",
        borderRadius: "12px",
        boxShadow: "0 4px 12px rgba(0,0,0,0.1)",
        background: "#fff",
        transition: "transform 0.3s ease, box-shadow 0.3s ease, opacity 0.8s ease",
        opacity: 1,
        animation: "fadeIn 1s ease-in-out",
      }}
      onMouseEnter={(e) => {
        e.currentTarget.style.transform = "translateY(-5px)";
        e.currentTarget.style.boxShadow = "0 8px 20px rgba(0,0,0,0.2)";
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.transform = "translateY(0)";
        e.currentTarget.style.boxShadow = "0 4px 12px rgba(0,0,0,0.1)";
      }}
    >
      <h2 style={{ textAlign: "center", marginBottom: "1rem", color: "#333" }}>
        Login
      </h2>
      {error && (
        <p style={{ color: "red", textAlign: "center", marginBottom: "1rem" }}>
          {error}
        </p>
      )}
      <form onSubmit={handleSubmit}>
        <div style={{ marginBottom: "1rem" }}>
          <label style={{ display: "block", marginBottom: "0.5rem" }}>
            Email
          </label>
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
            style={{
              width: "100%",
              padding: "0.7rem",
              border: "1px solid #ccc",
              borderRadius: "6px",
              outline: "none",
              transition: "border 0.3s ease",
            }}
            onFocus={(e) => (e.target.style.border = "1px solid #ff6b35")}
            onBlur={(e) => (e.target.style.border = "1px solid #ccc")}
          />
        </div>
        <div style={{ marginBottom: "1rem" }}>
          <label style={{ display: "block", marginBottom: "0.5rem" }}>
            Password
          </label>
          <input
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
            style={{
              width: "100%",
              padding: "0.7rem",
              border: "1px solid #ccc",
              borderRadius: "6px",
              outline: "none",
              transition: "border 0.3s ease",
            }}
            onFocus={(e) => (e.target.style.border = "1px solid #ff6b35")}
            onBlur={(e) => (e.target.style.border = "1px solid #ccc")}
          />
        </div>
        <button
          type="submit"
          style={{
            width: "100%",
            padding: "0.7rem",
            background: "#ff6b35",
            color: "#fff",
            fontWeight: "600",
            border: "none",
            borderRadius: "6px",
            cursor: "pointer",
            transition: "background 0.3s ease",
          }}
          onMouseEnter={(e) => (e.currentTarget.style.background = "#e85c2b")}
          onMouseLeave={(e) => (e.currentTarget.style.background = "#ff6b35")}
        >
          Login
        </button>
      </form>

      {/* Inline fade-in keyframes */}
      <style>{`
        @keyframes fadeIn {
          from { opacity: 0; transform: translateY(10px); }
          to { opacity: 1; transform: translateY(0); }
        }
      `}</style>
    </div>
  );
}
