"use client";
import Link from "next/link";

export default function PostCard({ post }) {
  return (
    <div style={styles.card} className="post-card">
      <img
        src={post.image || "/default.jpg"}
        alt={post.title}
        style={styles.image}
      />
      <div style={styles.body}>
        <h3 style={styles.title}>{post.title}</h3>
        <p style={styles.excerpt}>
          {post.excerpt || post.content?.slice(0, 100) + "..."}
        </p>
        <Link href={`/posts/${post.slug}`} style={styles.readMore}>
          Read More →
        </Link>
      </div>
    </div>
  );
}

const styles = {
  card: {
    border: "1px solid #ddd",
    borderRadius: "10px",
    overflow: "hidden",
    marginBottom: "20px",
    width: "100%",
    maxWidth: "300px", // ✅ slimmer card
    background: "#fff",
    display: "flex",
    flexDirection: "column",
    transition: "all 0.3s ease",
    boxShadow: "0 2px 6px rgba(0,0,0,0.1)",
  },
  image: {
    width: "100%",
    height: "140px", // ✅ reduced image height
    objectFit: "cover",
  },
  body: {
    padding: "12px", // ✅ less padding
    display: "flex",
    flexDirection: "column",
  },
  title: {
    fontSize: "1rem", // ✅ smaller font
    fontWeight: "600",
    marginBottom: "6px",
    lineHeight: "1.2",
    overflow: "hidden",
    textOverflow: "ellipsis",
    display: "-webkit-box",
    WebkitLineClamp: 2,
    WebkitBoxOrient: "vertical",
  },
  excerpt: {
    fontSize: "0.85rem", // ✅ smaller text
    color: "#555",
    marginBottom: "10px",
    flexGrow: 1,
    overflow: "hidden",
    textOverflow: "ellipsis",
    display: "-webkit-box",
    WebkitLineClamp: 2, // ✅ show less content
    WebkitBoxOrient: "vertical",
  },
  readMore: {
    alignSelf: "flex-start",
    color: "#fff",
    background: "#FF6B35",
    padding: "6px 12px", // ✅ smaller button
    borderRadius: "6px",
    textDecoration: "none",
    fontWeight: "600",
    fontSize: "0.8rem", // ✅ smaller font
    transition: "background 0.3s ease",
  },
};


