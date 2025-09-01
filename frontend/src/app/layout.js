"use client";
import "../styles/globals.css";
import "../styles/components.css";
import { AuthProvider } from "../context/AuthContext";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import About from "./about/page";
import HeroSection from "@/components/HeroSection";

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body style={{ margin: 0, fontFamily: "Arial, sans-serif" }}>
        <AuthProvider>
          <Navbar />
          {/* <HeroSection /> */}
          {/* <About /> */}
          <main style={{ minHeight: "80vh", padding: "1rem" }}>
            {children}
          </main>
          <Footer />
        </AuthProvider>
      </body>
    </html>
  );
}
