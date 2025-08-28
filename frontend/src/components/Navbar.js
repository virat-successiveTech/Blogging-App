"use client";
import Link from "next/link";
import { useContext, useState, useEffect } from "react";
import { AuthContext } from "../context/AuthContext";
import { usePathname, useRouter } from "next/navigation";
import axios from "axios";
import styles from "../styles/Navbar.module.css";

export default function Navbar() {
  const { user, logout } = useContext(AuthContext);
  const pathname = usePathname();
  const router = useRouter();

  const [search, setSearch] = useState("");
  const [suggestions, setSuggestions] = useState([]);
  const [error, setError] = useState("");

  // 🔎 Fetch suggestions as user types
  useEffect(() => {
    const fetchSuggestions = async () => {
      if (search.trim().length < 2) {
        setSuggestions([]);
        return;
      }

      try {
        const res = await axios.get(
          `http://localhost:4000/api/posts?title=${search}`
        );
        if (res.data.data.items.length > 0) {
          setSuggestions(res.data.data.items);
        } else {
          setSuggestions([]);
        }
      } catch (err) {
        setSuggestions([]);
      }
    };

    const delayDebounce = setTimeout(() => {
      fetchSuggestions();
    }, 300); // debounce for better performance

    return () => clearTimeout(delayDebounce);
  }, [search]);

  const handleSelect = (slug) => {
    setSearch("");
    setSuggestions([]);
    router.push(`/posts/${slug}`);
  };

  return (
    <nav className={styles.nav}>
      <Link href="/" className={styles.brand}>
        Blog App
      </Link>

      {pathname === "/" && (
        <div className={styles.searchWrapper}>
          <form className={styles.searchForm} onSubmit={(e) => e.preventDefault()}>
            <div className={styles.searchContainer}>
              <input
                type="text"
                placeholder="Search posts by title..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className={styles.searchInput}
              />
              <button type="submit" className={styles.searchBtn}>
                Search
              </button>
            </div>
          </form>

          {/* 🔽 Dropdown Suggestions */}
          {suggestions.length > 0 && (
            <ul className={styles.suggestionsList}>
              {suggestions.map((post) => (
                <li
                  key={post._id}
                  className={styles.suggestionItem}
                  onClick={() => handleSelect(post.slug)}
                >
                  {post.title}
                </li>
              ))}
            </ul>
          )}
        </div>
      )}

      <div className={styles.links}>
        <Link href="/" className={styles.link}>
          Home
        </Link>
        {user ? (
          <>
            <Link href="/create" className={styles.link}>
              Create
            </Link>
            <Link href="/profile" className={styles.link}>
              Profile
            </Link>
            {user.role === "admin" && (
              <Link href="/dashboard" className={styles.link}>
                Admin
              </Link>
            )}
            <button onClick={logout} className={styles.btn}>
              Logout
            </button>
          </>
        ) : (
          <>
            <Link href="/auth/login" className={styles.link}>
              Login
            </Link>
            <Link href="/auth/register" className={styles.link}>
              Register
            </Link>
          </>
        )}
      </div>
    </nav>
  );
}
