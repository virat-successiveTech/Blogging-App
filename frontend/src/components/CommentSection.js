"use client";
import { useEffect, useState, useContext } from "react";
import axios from "../lib/api";
import { AuthContext } from "../context/AuthContext";

export default function CommentSection({ postId }) {
  const [comments, setComments] = useState([]);
  const [content, setContent] = useState("");
  const [showAll, setShowAll] = useState(false);
  const { user } = useContext(AuthContext);

  useEffect(() => {
    axios.get(`/comments/${postId}`).then((res) => {
      const items =
        res.data?.data?.items ||
        res.data?.items ||
        res.data?.data ||
        res.data ||
        [];
      setComments(items);
    });
  }, [postId]);

  const addComment = async () => {
    if (!content.trim()) return;

    const res = await axios.post(`/comments/${postId}`, { content });
    let newComment = res.data?.data || res.data?.comment || res.data || null;

    // ✅ Ensure new comment has author info so delete works instantly
    if (newComment && user) {
      newComment = {
        ...newComment,
        author: {
          _id: user._id,
          name: user.name,
          avatarUrl: user.avatarUrl || null,
        },
      };
      setComments([newComment, ...comments]); // add at top
    }

    setContent("");
  };

  const deleteComment = async (commentId) => {
    try {
      await axios.delete(`/comments/${commentId}`);
      setComments(comments.filter((c) => c._id !== commentId)); // remove locally
    } catch (err) {
      console.error("Failed to delete comment:", err);
    }
  };

  const visibleComments = showAll ? comments : comments.slice(0, 2);

  return (
    <div style={styles.container}>
      <h4>Comments</h4>

      {comments.length > 0 ? (
        <>
          {visibleComments.map((c) => (
            <div key={c._id} style={styles.comment}>
              <div>
                <strong>{c.author?.name || "Anon"}:</strong> {c.content}
              </div>
              {user && c.author?._id === user._id && (
                <button
                  onClick={() => deleteComment(c._id)}
                  style={styles.deleteBtn}
                >
                  Delete
                </button>
              )}
            </div>
          ))}

          {!showAll && comments.length > 2 && (
            <button onClick={() => setShowAll(true)} style={styles.viewAllBtn}>
              View all comments ({comments.length})
            </button>
          )}
        </>
      ) : (
        <p style={{ color: "#666", fontStyle: "italic" }}>No comments yet.</p>
      )}

      {user && (
        <div style={styles.form}>
          <input
            value={content}
            onChange={(e) => setContent(e.target.value)}
            placeholder="Write a comment..."
            style={styles.input}
          />
          <button onClick={addComment} style={styles.btn}>
            Post
          </button>
        </div>
      )}
    </div>
  );
}

const styles = {
  container: { marginTop: "20px" },
  comment: {
    padding: "5px 0",
    borderBottom: "1px solid #eee",
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
  },
  form: { marginTop: "10px", display: "flex", gap: "10px" },
  input: { flex: 1, padding: "5px" },
  btn: { padding: "5px 10px", cursor: "pointer" },
  viewAllBtn: {
    marginTop: "8px",
    background: "none",
    border: "none",
    color: "#0070f3",
    cursor: "pointer",
    padding: 0,
    fontSize: "14px",
  },
  deleteBtn: {
    background: "none",
    border: "none",
    color: "red",
    cursor: "pointer",
    fontSize: "13px",
  },
};
