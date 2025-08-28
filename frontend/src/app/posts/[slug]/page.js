"use client";
import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import axios from "axios";
import CommentSection from "../../../components/CommentSection";
import LikeButton from "../../../components/LikeButton";
import "./post.css"; // ⬅️ import CSS file

export default function PostPage() {
  const { slug } = useParams();
  const [post, setPost] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    if (!slug) return;
    const fetchPost = async () => {
      try {
        const res = await axios.get(`http://localhost:4000/api/posts/${slug}`, {
          withCredentials: true,
        });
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

      {/* Like Button */}
      <div className="like-section">
        <LikeButton postId={post._id} />
      </div>

      {/* Comments */}
      <section className="comments-section">
        <h2 className="comments-title">💬 Comments</h2>
        <CommentSection postId={post._id} />
      </section>
    </div>
  );
}
