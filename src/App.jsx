import React, { useState } from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import Navbar from "./components/layout/Navbar";
import Footer from "./components/layout/Footer";
import ScrollToTop from "./components/layout/ScrollToTop";
import AuthModal from "./components/auth/AuthModal";
import Home from "./Page/Home";
import CohortsPage from "./Page/CohortsPage";
import CourseDetail from "./Page/CourseDetail";
import CoursePlayerPage from "./Page/CoursePlayerPage";
import BlogPage from "./Page/BlogPage";
import BlogDetailPage from "./Page/BlogDetailPage";
import ProductsPage from "./Page/ProductsPage";
import AboutPage from "./Page/AboutPage";
import ProfilePage from "./Page/ProfilePage";
import AdminPage from "./Page/AdminPage";
import "./App.css";

function App() {
  const [isAuthOpen, setIsAuthOpen] = useState(false);
  
  // Default logged in user state (Vishal Saxena)
  const [user, setUser] = useState({
    name: "Vishal Saxena",
    email: "vishalsaxena1605@gmail.com",
    phone: "7417753411",
    avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=400&auto=format&fit=crop"
  });

  const handleLoginSuccess = (userData) => {
    setUser(userData);
  };

  const handleLogout = () => {
    setUser(null);
  };

  return (
    <Router>
      <ScrollToTop />
      <div className="flex flex-col min-h-screen bg-[#070708] text-white">
        <Navbar
          user={user}
          onOpenAuth={() => setIsAuthOpen(true)}
          onLogout={handleLogout}
        />
        
        <main className="flex-grow">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/cohorts" element={<CohortsPage />} />
            <Route path="/course" element={<CourseDetail />} />
            <Route path="/course/learn" element={<CoursePlayerPage />} />
            <Route path="/course/:id" element={<CourseDetail />} />
            <Route path="/course/:id/learn" element={<CoursePlayerPage />} />
            <Route path="/blog" element={<BlogPage />} />
            <Route path="/blog/:id" element={<BlogDetailPage />} />
            <Route path="/udemy" element={<BlogPage />} />
            <Route path="/products" element={<ProductsPage />} />
            <Route path="/about" element={<AboutPage />} />
            <Route path="/reviews" element={<AboutPage />} />
            <Route
              path="/profile"
              element={<ProfilePage user={user} setUser={setUser} />}
            />
            <Route
              path="/admin"
              element={<AdminPage user={user} onLogout={handleLogout} />}
            />
          </Routes>
        </main>

        <Footer />

        <AuthModal
          isOpen={isAuthOpen}
          onClose={() => setIsAuthOpen(false)}
          onLoginSuccess={handleLoginSuccess}
        />

        <ToastContainer position="top-right" theme="dark" autoClose={3000} />
      </div>
    </Router>
  );
}

export default App;
