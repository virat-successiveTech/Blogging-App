"use client";
import { useState } from "react";
import axios from "axios";
import { useRouter } from "next/navigation";
export default function CreatePostPage() {
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [image, setImage] = useState("");
  const [category, setCategory] = useState(""); // ✅ new state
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
        { title, content, image, category }, // ✅ send category too
        { withCredentials: true }
      );
      router.push("/"); // redirect to homepage after success
    } catch (err) {
      setError(err.response?.data?.error?.message || "Failed to create post");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div>
      <main style={{ maxWidth: "600px", margin: "2rem auto", padding: "0 1rem" }}>
        <h1 style={{ textAlign: "center", marginBottom: "1.5rem" }}>Create a New Post</h1>
        {error && (
          <p style={{ color: "red", textAlign: "center", marginBottom: "1rem" }}>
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
            style={{ padding: "0.5rem", fontSize: "1rem" }}
          />
          <textarea
            placeholder="Post Content"
            value={content}
            onChange={(e) => setContent(e.target.value)}
            rows={6}
            required
            style={{ padding: "0.5rem", fontSize: "1rem" }}
          />
          <input
            type="text"
            placeholder="Image URL"
            value={image}
            onChange={(e) => setImage(e.target.value)}
            style={{ padding: "0.5rem", fontSize: "1rem" }}
          />

          {/* ✅ Category Dropdown */}
          <select
            value={category}
            onChange={(e) => setCategory(e.target.value)}
            required
            style={{ padding: "0.5rem", fontSize: "1rem" }}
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
              backgroundColor: "#333",
              color: "white",
              border: "none",
              cursor: "pointer",
              fontSize: "1rem",
            }}
          >
            {loading ? "Creating..." : "Create Post"}
          </button>
        </form>
      </main>
    </div>
  );
}
