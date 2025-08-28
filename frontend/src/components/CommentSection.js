"use client";
import { useEffect, useState, useContext } from "react";
import axios from "../lib/api";
import { AuthContext } from "../context/AuthContext";

export default function CommentSection({ postId }) {
  const [comments, setComments] = useState([]);
  const [text, setText] = useState("");
  const { user } = useContext(AuthContext);

  useEffect(() => {
    axios.get(`/comments/${postId}`).then((res) => {
      // safely handle response structure
      const items =
        res.data?.data?.items || // case: { data: { items: [...] } }
        res.data?.items ||       // case: { items: [...] }
        res.data?.data ||        // case: { data: [...] }
        res.data || [];          // case: plain array
      setComments(items);
    });
  }, [postId]);

  const addComment = async () => {
    if (!text.trim()) return;
    const res = await axios.post(`/comments/${postId}`, { text });

    // safely extract the new comment
    const newComment =
      res.data?.data ||
      res.data?.comment ||
      res.data ||
      null;

    if (newComment) {
      setComments([...comments, newComment]);
    }
    setText("");
  };

  return (
    <div style={styles.container}>
      <h4>Comments</h4>
      {comments.length > 0 ? (
        comments.map((c) => (
          <div key={c._id} style={styles.comment}>
            <strong>{c.author?.username || "Anon"}:</strong> {c.text}
          </div>
        ))
      ) : (
        <p style={{ color: "#666", fontStyle: "italic" }}>No comments yet.</p>
      )}
      {user && (
        <div style={styles.form}>
          <input
            value={text}
            onChange={(e) => setText(e.target.value)}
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
  comment: { padding: "5px 0", borderBottom: "1px solid #eee" },
  form: { marginTop: "10px", display: "flex", gap: "10px" },
  input: { flex: 1, padding: "5px" },
  btn: { padding: "5px 10px", cursor: "pointer" },
};
