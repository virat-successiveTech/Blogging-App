"use client";
import { useEffect, useState } from "react";
import axios from "axios";

export default function DashboardPage() {
  const [users, setUsers] = useState([]);
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // Fetch all users & posts (admin only)
  useEffect(() => {
    const fetchData = async () => {
      try {
        const [usersRes, postsRes] = await Promise.all([
          axios.get("http://localhost:4000/api/users", { withCredentials: true }),
          axios.get("http://localhost:4000/api/posts", { withCredentials: true }),
        ]);

        console.log("Users API response:", usersRes.data);
        console.log("Posts API response:", postsRes.data);

        setUsers(usersRes.data.data.items || []);
        setPosts(postsRes.data.data.items || []);
      } catch (err) {
        setError(err.response?.data?.error?.message || "Failed to fetch data");
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, []);

  // Change role
  const changeRole = async (userId, newRole) => {
    try {
      await axios.patch(
        `http://localhost:4000/api/users/${userId}/role`,
        { role: newRole },
        { withCredentials: true }
      );
      setUsers((prev) =>
        prev.map((u) => (u._id === userId ? { ...u, role: newRole } : u))
      );
    } catch (err) {
      alert("Failed to update role");
    }
  };

  // Change status
  const changeStatus = async (userId, newStatus) => {
    try {
      await axios.patch(
        `http://localhost:4000/api/users/${userId}/status`,
        { status: newStatus },
        { withCredentials: true }
      );
      setUsers((prev) =>
        prev.map((u) => (u._id === userId ? { ...u, status: newStatus } : u))
      );
    } catch (err) {
      alert("Failed to update status");
    }
  };

  // Delete post
  const deletePost = async (postId) => {
    if (!window.confirm("Are you sure you want to delete this post?")) return;

    try {
      await axios.delete(`http://localhost:4000/api/posts/${postId}`, {
        withCredentials: true,
      });
      setPosts((prev) => prev.filter((p) => p._id !== postId));
    } catch (err) {
      alert("Failed to delete post");
    }
  };

  if (loading) return <p style={{ textAlign: "center" }}>Loading dashboard...</p>;
  if (error) return <p style={{ color: "red", textAlign: "center" }}>{error}</p>;

  return (
    <div>
      <main style={{ maxWidth: "1000px", margin: "2rem auto", padding: "0 1rem" }}>
        <h1 style={{ textAlign: "center", marginBottom: "1.5rem" }}>Admin Dashboard</h1>

        {/* Users Management */}
        <h2 style={{ marginTop: "2rem" }}>Users</h2>
        <table style={{ width: "100%", borderCollapse: "collapse", marginTop: "1rem" }}>
          <thead>
            <tr style={{ backgroundColor: "#f2f2f2" }}>
              <th style={{ border: "1px solid #ccc", padding: "8px" }}>Username</th>
              <th style={{ border: "1px solid #ccc", padding: "8px" }}>Email</th>
              <th style={{ border: "1px solid #ccc", padding: "8px" }}>Role</th>
              <th style={{ border: "1px solid #ccc", padding: "8px" }}>Status</th>
              <th style={{ border: "1px solid #ccc", padding: "8px" }}>Actions</th>
            </tr>
          </thead>
          <tbody>
            {users.map((u) => (
              <tr key={u._id}>
                <td style={{ border: "1px solid #ccc", padding: "8px" }}>{u.name}</td>
                <td style={{ border: "1px solid #ccc", padding: "8px" }}>{u.email}</td>
                <td style={{ border: "1px solid #ccc", padding: "8px" }}>{u.role}</td>
                <td style={{ border: "1px solid #ccc", padding: "8px" }}>{u.status}</td>
                <td style={{ border: "1px solid #ccc", padding: "8px" }}>
                  <button
                    onClick={() => changeRole(u._id, u.role === "admin" ? "user" : "admin")}
                    style={{ marginRight: "0.5rem" }}
                  >
                    Toggle Role
                  </button>
                  <button
                    onClick={() =>
                      changeStatus(u._id, u.status === "active" ? "banned" : "active")
                    }
                  >
                    Toggle Status
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>

        {/* Posts Management */}
        <h2 style={{ marginTop: "3rem" }}>Blog Posts</h2>
        <table style={{ width: "100%", borderCollapse: "collapse", marginTop: "1rem" }}>
          <thead>
            <tr style={{ backgroundColor: "#f2f2f2" }}>
              <th style={{ border: "1px solid #ccc", padding: "8px" }}>Title</th>
        
              <th style={{ border: "1px solid #ccc", padding: "8px" }}>Category</th>
              <th style={{ border: "1px solid #ccc", padding: "8px" }}>Actions</th>
            </tr>
          </thead>
          <tbody>
            {posts.map((p) => (
              <tr key={p._id}>
                <td style={{ border: "1px solid #ccc", padding: "8px" }}>{p.title}</td>

                <td style={{ border: "1px solid #ccc", padding: "8px" }}>{p.category}</td>
                <td style={{ border: "1px solid #ccc", padding: "8px" }}>
                  <button
                    onClick={() => deletePost(p._id)}
                    style={{ background: "red", color: "white", padding: "6px 10px", border: "none", borderRadius: "4px", cursor: "pointer" }}
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </main>
    </div>
  );
}
