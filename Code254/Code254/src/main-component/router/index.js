import React, { useState, useEffect, Suspense, lazy } from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";

import Header from "../../components/header/Header";

// Pages
import Homepage from "../HomePage/HomePage";
import AboutUsPage from "../AboutUsPage/AboutUsPage";
import PricingPage from "../PricingPage/PricingPage";
import PortfolioPage from "../PortfolioPage/PortfolioPage";
import PortfolioSinglePage from "../PortfolioSinglePage/PortfolioSinglePage";
import TeamPage from "../TeamPage/TeamPage";
import TeamSinglePage from "../TeamSinglePage/TeamSinglePage";
import ServicePage from "../ServicePage/ServicePage";
import ServiceSinglePage from "../ServiceSinglePage/ServiceSinglePage";
import BlogPage from "../BlogPage/BlogPage";
import BlogDetails from "../BlogDetails/BlogDetails";
import ContactPage from "../ContactPage/ContactPage";
import WhyUs from "../AboutUsPage/WhyUs";

// Auth Pages
import Login from "../../components/login/Login";
import Register from "../../Pages/Register";
import ForgotPassword from "../../Pages/ForgotPassword";

import { auth } from "../../firebaseConfig";
import { onAuthStateChanged } from "firebase/auth";

// Lazy-loaded components for performance
const Dashboard = lazy(() => import("../../components/dashboard/Dashboard"));
const IntroductionToComputers = lazy(() => import("../../Courses/IntroductionToComputers"));

const AppRoutes = () => {
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  // Listen to Firebase auth state changes
  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (user) => {
      if (user) {
        setIsLoggedIn(true);
        localStorage.setItem("code254_logged_in", "true");
        localStorage.setItem("code254_user_name", user.displayName || "User");
        localStorage.setItem("code254_user_email", user.email);
      } else {
        setIsLoggedIn(false);
        localStorage.removeItem("code254_logged_in");
        localStorage.removeItem("code254_user_name");
        localStorage.removeItem("code254_user_email");
      }
    });
    return () => unsubscribe();
  }, []);

  // Protected route wrapper
  const ProtectedRoute = ({ children }) => {
    return isLoggedIn ? children : <Login />;
  };

  return (
    <BrowserRouter>
      <Header isLoggedIn={isLoggedIn} setIsLoggedIn={setIsLoggedIn} />
      <Suspense fallback={<div style={{ textAlign: "center", marginTop: 100 }}>Loading...</div>}>
        <Routes>
          {/* ===== Public Routes ===== */}
          <Route path="/" element={<Homepage />} />
          <Route path="/home" element={<Homepage />} />
          <Route path="/about" element={<AboutUsPage />} />
          <Route path="/pricing" element={<PricingPage />} />
          <Route path="/portfolio" element={<PortfolioPage />} />
          <Route path="/portfolio_details/:slug" element={<PortfolioSinglePage />} />
          <Route path="/team" element={<TeamPage />} />
          <Route path="/team-single/:slug" element={<TeamSinglePage />} />
          <Route path="/service" element={<ServicePage />} />
          <Route path="/service-single/:slug" element={<ServiceSinglePage />} />
          <Route path="/blog" element={<BlogPage />} />
          <Route path="/blog-single/:slug" element={<BlogDetails />} />
          <Route path="/contact" element={<ContactPage />} />
          <Route path="/why-us" element={<WhyUs />} />

          {/* ===== Protected Courses ===== */}
          <Route
            path="/courses/introduction-to-computers"
            element={
              <ProtectedRoute>
                <IntroductionToComputers />
              </ProtectedRoute>
            }
          />

          {/* ===== Protected Dashboard ===== */}
          <Route
            path="/dashboard"
            element={
              <ProtectedRoute>
                <Dashboard />
              </ProtectedRoute>
            }
          />

          {/* ===== Auth Routes ===== */}
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route path="/forgot-password" element={<ForgotPassword />} />
        </Routes>
      </Suspense>
    </BrowserRouter>
  );
};

export default AppRoutes;
