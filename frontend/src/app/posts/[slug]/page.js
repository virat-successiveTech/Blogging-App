"use client";
import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import axios from "axios";
import CommentSection from "../../../components/CommentSection";
import LikeButton from "../../../components/LikeButton";
import Link from "next/link";
import "./post.css"; // ⬅️ import CSS file

export default function PostPage() {
  const { slug } = useParams();
  const router = useRouter();
  const [post, setPost] = useState(null);
  const [user, setUser] = useState(null); // 🔹 store logged-in user
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    // 🔹 Load logged-in user from localStorage
    const storedUser = localStorage.getItem("user");
    if (storedUser) {
      setUser(JSON.parse(storedUser));
    }

    if (!slug) return;
    const fetchPost = async () => {
      try {
        const res = await axios.get(
          `http://localhost:4000/api/posts/${slug}`, // ✅ fetch by slug
          { withCredentials: true }
        );
        setPost(res.data.data);
      } catch (err) {
        setError(err.response?.data?.error?.message || "Failed to load post");
      } finally {
        setLoading(false);
      }
    };
    fetchPost();
  }, [slug]);

  if (loading) return <p className="loading">Loading post...</p>;
  if (error) return <p className="error">{error}</p>;
  if (!post) return <p className="not-found">Post not found</p>;

  return (
    <div className="post-container">
      <header className="post-header">
        <h1 className="post-title">{post.title}</h1>
        <p className="post-author">By {post.author?.name || "Unknown"}</p>
      </header>

      {post.image && (
        <img src={post.image} alt={post.title} className="post-image" />
      )}

      <article className="post-content">{post.content}</article>

      {/* ✅ Update Button (only for admins) */}
      {user?.role === "admin" && (
        <div className="update-section">
          <Link href={`/update/${post.slug}`} className="update-btn">
            ✏️ Update Post
          </Link>
        </div>
      )}

      {/* ✅ Like Button (uses post._id internally for likes API) */}
      <div className="like-section">
        <LikeButton postId={post._id} slug={slug} />
      </div>

      {/* ✅ Comments (still work with post._id) */}
      <section className="comments-section">
        <h2 className="comments-title">💬 Comments</h2>
        <CommentSection postId={post._id} />
      </section>
    </div>
  );
}
