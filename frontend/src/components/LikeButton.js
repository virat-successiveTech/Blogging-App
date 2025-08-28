"use client";
import { useState, useEffect, useContext } from "react";
import axios from "../lib/api";
import { AuthContext } from "../context/AuthContext";

export default function LikeButton({ postId }) {
  const [likes, setLikes] = useState(0);
  const [liked, setLiked] = useState(false);
  const { user } = useContext(AuthContext);

  useEffect(() => {
    // Ideally backend should return if user liked it, but here keeping simple
    axios.get(`/posts/${postId}`).then(res => {
      setLikes(res.data.data.likes?.length || 0);
    });
  }, [postId]);

  const toggleLike = async () => {
    if (!user) return alert("Login first!");
    const res = await axios.post(`/likes/${postId}/toggle`);
    setLiked(res.data.data.liked);
    setLikes(res.data.data.totalLikes);
  };

  return (
    <button onClick={toggleLike} style={styles.btn}>
      {liked ? "❤️" : "🤍"} {likes}
    </button>
  );
}

const styles = {
  btn: { border: "none", background: "transparent", cursor: "pointer", fontSize: "18px" }
};
