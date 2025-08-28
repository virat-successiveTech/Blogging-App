"use client";
import { useEffect, useState } from "react";
import axios from "axios";
import PostCard from "../components/PostCard";
import "../styles/home.css";

export default function HomePage() {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [category, setCategory] = useState(""); // ✅ category filter

  const categories = ["Technology", "Sports", "Entertainment", "Education", "Lifestyle"];

  const fetchPosts = async (pageNum, selectedCategory = "") => {
    setLoading(true);
    try {
      let url = `http://localhost:4000/api/posts?page=${pageNum}&limit=15`;
      if (selectedCategory) {
        url += `&category=${encodeURIComponent(selectedCategory)}`;
      }
      const res = await axios.get(url);
      console.log(res.data);
      if (res.data.success) {
        setPosts(res.data.data.items || []);
        setTotalPages(res.data.data.pages || 1);
      } else {
        console.error(res.data.error?.message || "Failed to fetch posts");
      }
    } catch (err) {
      console.error("Error fetching posts:", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchPosts(page, category);
  }, [page, category]);

  if (loading) return <p className="loading">Loading...</p>;

  return (
    <div className="home-container">
      {/* ✅ Heading and Subheading */}
      <header className="home-header">
        <h1 className="home-title">Welcome to Blog App</h1>
        <p className="home-subtitle">
          Discover amazing stories, insights, and ideas shared by our community.
        </p>
      </header>

      {/* ✅ Category Filter */}
      <div className="category-filter">
        <label>Filter by Category: </label>
        <select
          value={category}
          onChange={(e) => {
            setCategory(e.target.value);
            setPage(1); // reset to first page on filter change
          }}
        >
          <option value="">All</option>
          {categories.map((cat) => (
            <option key={cat} value={cat}>
              {cat}
            </option>
          ))}
        </select>
      </div>

      <div className="posts-grid">
        {posts.length > 0 ? (
          posts.map((post) => <PostCard key={post._id} post={post} />)
        ) : (
          <p className="no-posts">No posts available</p>
        )}
      </div>

      {/* ✅ Pagination Controls */}
      <div className="pagination">
        <button
          disabled={page === 1}
          onClick={() => setPage(page - 1)}
          className="pagination-btn"
        >
          ⬅ Prev
        </button>

        <span className="pagination-info">
          Page {page} of {totalPages}
        </span>

        <button
          disabled={page === totalPages}
          onClick={() => setPage(page + 1)}
          className="pagination-btn"
        >
          Next ➡
        </button>
      </div>
    </div>
  );
}
