"use client";
import { useState, useEffect, useContext } from "react";
import axios from "../lib/api";
import { AuthContext } from "../context/AuthContext";

export default function LikeButton({ postId }) {
  const [likes, setLikes] = useState(0);
  const [liked, setLiked] = useState(false);
  const { user } = useContext(AuthContext);

  // 🔹 Load current like status + count
  useEffect(() => {
    if (!postId || !user) return;

    axios
      .get(`/likes/${postId}/status`, { withCredentials: true })
      .then((res) => {
        setLiked(res.data.liked);
        setLikes(res.data.totalLikes);
      })
      .catch((err) => {
        console.error("Failed to fetch like status:", err);
      });
  }, [postId, user]);

  // 🔹 Toggle like
  const toggleLike = async () => {
    if (!user) return alert("Login first!");

    try {
      const res = await axios.post(`/likes/${postId}`, {}, { withCredentials: true });
      setLiked(res.data.liked);
      setLikes(res.data.totalLikes);
    } catch (err) {
      console.error("Failed to toggle like", err);
      alert("Failed to toggle like");
    }
  };

  return (
    <>
      <button onClick={toggleLike} style={styles.btn}>
        {liked ? "❤️" : "🤍"}
      </button>
      <span>{likes}</span>
    </>
  );
}

const styles = {
  btn: {
    border: "none",
    background: "transparent",
    cursor: "pointer",
    fontSize: "18px",
    marginRight: "5px",
  },
};
