"use client";
import { useState } from "react";
import axios from "axios";
import { useRouter } from "next/navigation";

export default function CreatePostPage() {
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [image, setImage] = useState("");
  const [category, setCategory] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const router = useRouter();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError("");

    try {
      await axios.post(
        "http://localhost:4000/api/posts",
        { title, content, image, category },
        { withCredentials: true }
      );
      router.push("/");
    } catch (err) {
      setError(err.response?.data?.error?.message || "Failed to create post");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div
      style={{
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        minHeight: "100vh",
        background: "#f4f4f9",
      }}
    >
      <main
        style={{
          maxWidth: "600px",
          width: "100%",
          margin: "2rem auto",
          padding: "2rem",
          borderRadius: "12px",
          boxShadow: "0 8px 20px rgba(0,0,0,0.15)",
          background: "white",
          transition: "transform 0.3s ease, box-shadow 0.3s ease",
        }}
        onMouseEnter={(e) => {
          e.currentTarget.style.transform = "translateY(-5px)";
          e.currentTarget.style.boxShadow = "0 12px 25px rgba(0,0,0,0.2)";
        }}
        onMouseLeave={(e) => {
          e.currentTarget.style.transform = "translateY(0)";
          e.currentTarget.style.boxShadow = "0 8px 20px rgba(0,0,0,0.15)";
        }}
      >
        <h1
          style={{
            textAlign: "center",
            marginBottom: "1.5rem",
            color: "#333",
            fontSize: "1.8rem",
          }}
        >
          Create a New Post
        </h1>

        {error && (
          <p
            style={{
              color: "red",
              textAlign: "center",
              marginBottom: "1rem",
              fontWeight: "bold",
            }}
          >
            {error}
          </p>
        )}

        <form
          onSubmit={handleSubmit}
          style={{ display: "flex", flexDirection: "column", gap: "1rem" }}
        >
          <input
            type="text"
            placeholder="Post Title"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            required
            style={{
              padding: "0.75rem",
              fontSize: "1rem",
              border: "1px solid #ccc",
              borderRadius: "6px",
              transition: "border 0.3s",
            }}
            onFocus={(e) => (e.target.style.border = "1px solid #ff6600")}
            onBlur={(e) => (e.target.style.border = "1px solid #ccc")}
          />
          <textarea
            placeholder="Post Content"
            value={content}
            onChange={(e) => setContent(e.target.value)}
            rows={6}
            required
            style={{
              padding: "0.75rem",
              fontSize: "1rem",
              border: "1px solid #ccc",
              borderRadius: "6px",
              transition: "border 0.3s",
            }}
            onFocus={(e) => (e.target.style.border = "1px solid #ff6600")}
            onBlur={(e) => (e.target.style.border = "1px solid #ccc")}
          />
          <input
            type="text"
            placeholder="Image URL"
            value={image}
            onChange={(e) => setImage(e.target.value)}
            style={{
              padding: "0.75rem",
              fontSize: "1rem",
              border: "1px solid #ccc",
              borderRadius: "6px",
              transition: "border 0.3s",
            }}
            onFocus={(e) => (e.target.style.border = "1px solid #ff6600")}
            onBlur={(e) => (e.target.style.border = "1px solid #ccc")}
          />

          {/* Category Dropdown */}
          <select
            value={category}
            onChange={(e) => setCategory(e.target.value)}
            required
            style={{
              padding: "0.75rem",
              fontSize: "1rem",
              border: "1px solid #ccc",
              borderRadius: "6px",
              background: "white",
              transition: "border 0.3s",
            }}
            onFocus={(e) => (e.target.style.border = "1px solid #ff6600")}
            onBlur={(e) => (e.target.style.border = "1px solid #ccc")}
          >
            <option value="">Select Category</option>
            <option value="Technology">Technology</option>
            <option value="Sports">Sports</option>
            <option value="Health">Health</option>
            <option value="Travel">Travel</option>
            <option value="Education">Education</option>
          </select>

          <button
            type="submit"
            disabled={loading}
            style={{
              padding: "0.75rem",
              backgroundColor: loading ? "#ff9966" : "#ff6600",
              color: "white",
              border: "none",
              cursor: "pointer",
              fontSize: "1rem",
              borderRadius: "6px",
              transition: "background 0.3s, transform 0.2s",
            }}
            onMouseEnter={(e) => {
              if (!loading) {
                e.currentTarget.style.backgroundColor = "#e65c00"; // darker orange on hover
                e.currentTarget.style.transform = "scale(1.03)";
              }
            }}
            onMouseLeave={(e) => {
              if (!loading) {
                e.currentTarget.style.backgroundColor = "#ff6600";
                e.currentTarget.style.transform = "scale(1)";
              }
            }}
          >
            {loading ? "Creating..." : "Create Post"}
          </button>
        </form>
      </main>
    </div>
  );
}
