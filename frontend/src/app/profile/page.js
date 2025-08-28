"use client";
import { useEffect, useState, useContext } from "react";
import axios from "axios";
import { AuthContext } from "../../context/AuthContext"; // ✅ direct import

export default function ProfilePage() {
  const [profileData, setProfileData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  

  // ✅ Get logout function + current user from context
  const {  logout } = useContext(AuthContext);

  useEffect(() => {
    const fetchProfile = async () => {
      try {
        const res = await axios.get("http://localhost:4000/api/users/me", {
          withCredentials: true,
        });
        setProfileData(res.data.data);
      } catch (err) {
        setError("You must be logged in to view your profile.");
      } finally {
        setLoading(false);
      }
    };
    fetchProfile();
  }, []);

  const handleLogout = async () => {
    try {
      await logout(); // ✅ now uses your AuthContext logout
    } catch (err) {
      console.error("Logout failed", err);
    }
  };

  if (loading) return <p style={{ textAlign: "center" }}>Loading profile...</p>;
  if (error) return <p style={{ color: "red", textAlign: "center" }}>{error}</p>;

  return (
    <div>
    
      <main style={{ maxWidth: "600px", margin: "2rem auto", padding: "1rem" }}>
        <h1 style={{ fontSize: "1.8rem", marginBottom: "1rem" }}>My Profile</h1>
        {profileData ? (
          <div
            style={{
              border: "1px solid #ddd",
              borderRadius: "8px",
              padding: "1rem",
              background: "#fafafa",
            }}
          >
            <p><strong>Username:</strong> {profileData.name}</p>
            <p><strong>Email:</strong> {profileData.email}</p>
            <p><strong>Role:</strong> {profileData.role}</p>
            <p><strong>Status:</strong> {profileData.status}</p>

            <button
              onClick={handleLogout}
              style={{
                marginTop: "1rem",
                padding: "0.6rem 1.2rem",
                background: "#e63946",
                color: "white",
                border: "none",
                borderRadius: "4px",
                cursor: "pointer",
              }}
            >
              Logout
            </button>
          </div>
        ) : (
          <p>No profile data found.</p>
        )}
      </main>
      
    </div>
  );
}
