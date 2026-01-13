import React, { useState, useEffect, useRef } from "react";
import { Link, useNavigate } from "react-router-dom";
import icon10 from "../../images/avatar/avatar_7.webp";
import logo from "../../images/site_logo/site_logo_3.svg";
import MobileMenu from "../MobileMenu/MobileMenu";
import { onAuthStateChanged, signOut } from "firebase/auth";
import { auth } from "../../firebaseConfig";
import confetti from "canvas-confetti";

const Header = ({ isLoggedIn, setIsLoggedIn }) => {
  const [mobailActive, setMobailState] = useState(false);
  const [isSticky, setSticky] = useState(false);
  const [user, setUser] = useState(null);
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const dropdownRef = useRef(null);
  const navigate = useNavigate();
  const [showDonateModal, setShowDonateModal] = useState(false);

  const ClickHandler = () => window.scrollTo(10, 0);

  const handleLogout = async () => {
    await signOut(auth);
    setUser(null);
    setDropdownOpen(false);
    if (setIsLoggedIn) setIsLoggedIn(false);
    navigate("/");
  };

  const triggerConfetti = (color = "#4CAF50") => {
    confetti({
      particleCount: 100,
      spread: 70,
      origin: { y: 0.6 },
      colors: [color],
    });
  };

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
      setUser(currentUser);
      if (setIsLoggedIn) setIsLoggedIn(!!currentUser);
    });
    return () => unsubscribe();
  }, [setIsLoggedIn]);

  useEffect(() => {
    const handleScroll = () => setSticky(window.scrollY > 80);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
        setDropdownOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const loginStyle = {
    padding: "8px 20px",
    borderRadius: "8px",
    border: "2px solid #0c55db",
    color: "#110fac",
    textDecoration: "none",
    fontWeight: "600",
  };

  const signupStyle = {
    ...loginStyle,
    backgroundColor: "#0c55db",
    color: "#fff",
  };

  return (
    <header className="site_header site_header_1">
      {/* Top Header */}
      <div className="header_top text-center">
        <div className="container">
          <p className="m-0">
            Support our <b>mission</b> to teach coding in schools across Kenya.{" "}
            <Link onClick={ClickHandler} to="/pricing">
              <u>Learn more</u> <i className="fa-solid fa-angle-right"></i>
            </Link>
          </p>
        </div>
      </div>

      {/* Main Header */}
      <div
        className={`header_bottom stricky ${
          isSticky ? "stricked-menu stricky-fixed" : ""
        }`}
      >
        <div className="container">
          <div className="row align-items-center">
            {/* Logo */}
            <div className="col-xl-3 col-lg-2 col-5">
              <div className="site_logo">
                <Link onClick={ClickHandler} className="site_link" to="/">
                  <img src={logo} alt="Site Logo" />
                </Link>
              </div>
            </div>

            {/* Main Menu */}
            <div className="col-xl-6 col-lg-7 col-2">
              <nav className="main_menu navbar navbar-expand-lg">
                <div
                  className="main_menu_inner collapse navbar-collapse justify-content-lg-center"
                  id="main_menu_dropdown"
                >
                  <ul className="main_menu_list unordered_list justify-content-center">
                    <li>
                      <Link onClick={ClickHandler} className="nav-link" to="/">
                        Start Coding
                      </Link>
                    </li>

                    {/* Courses Dropdown */}
                    <li className="dropdown">
                      <Link
                        onClick={ClickHandler}
                        className="nav-link"
                        to="/home_software_company"
                        id="courses_submenu"
                        role="button"
                        data-bs-toggle="dropdown"
                        aria-expanded="false"
                      >
                        Courses
                      </Link>
                      <div
                        className="dropdown-menu mega_menu_wrapper p-0"
                        aria-labelledby="courses_submenu"
                      >
                        {/* Original course dropdown content unchanged */}
                        <div className="container">
                          <div className="row justify-content-lg-between">
                            <div className="col-lg-4">
                              <div className="megamenu_widget">
                                <h3 className="megamenu_info_title">
                                  Programming Fundamentals
                                </h3>
                                <ul className="icon_list unordered_list_block">
                                  <li>
                                    <Link
                                      onClick={ClickHandler}
                                      to="/courses/introduction-to-computers"
                                    >
                                      Scratch Programming
                                    </Link>
                                  </li>
                                  <li>
                                    <Link
                                      onClick={ClickHandler}
                                      to="/courses/python-basics"
                                    >
                                      Python Basics
                                    </Link>
                                  </li>
                                  <li>
                                    <Link
                                      onClick={ClickHandler}
                                      to="/courses/javascript-essentials"
                                    >
                                      JavaScript Essentials
                                    </Link>
                                  </li>
                                  <li>
                                    <Link
                                      onClick={ClickHandler}
                                      to="/courses/html-css-intro"
                                    >
                                      Intro to HTML & CSS
                                    </Link>
                                  </li>
                                </ul>
                              </div>
                            </div>
                            <div className="col-lg-4">
                              <div className="megamenu_widget">
                                <h3 className="megamenu_info_title">Web Development</h3>
                                <ul className="icon_list unordered_list_block">
                                  <li>
                                    <Link
                                      onClick={ClickHandler}
                                      to="/courses/frontend-development"
                                    >
                                      Frontend Development
                                    </Link>
                                  </li>
                                  <li>
                                    <Link
                                      onClick={ClickHandler}
                                      to="/courses/backend-development"
                                    >
                                      Backend Development
                                    </Link>
                                  </li>
                                  <li>
                                    <Link
                                      onClick={ClickHandler}
                                      to="/courses/fullstack-development"
                                    >
                                      Fullstack Development
                                    </Link>
                                  </li>
                                  <li>
                                    <Link
                                      onClick={ClickHandler}
                                      to="/courses/ui-ux-design"
                                    >
                                      UI/UX Design Basics
                                    </Link>
                                  </li>
                                </ul>
                              </div>
                            </div>
                            <div className="col-lg-4">
                              <div className="megamenu_widget">
                                <h3 className="megamenu_info_title">Robotics & AI</h3>
                                <ul className="icon_list unordered_list_block">
                                  <li>
                                    <Link
                                      onClick={ClickHandler}
                                      to="/courses/robotics-basics"
                                    >
                                      Robotics Basics
                                    </Link>
                                  </li>
                                  <li>
                                    <Link
                                      onClick={ClickHandler}
                                      to="/courses/arduino-projects"
                                    >
                                      Arduino Projects
                                    </Link>
                                  </li>
                                  <li>
                                    <Link
                                      onClick={ClickHandler}
                                      to="/courses/artificial-intelligence"
                                    >
                                      Intro to AI
                                    </Link>
                                  </li>
                                  <li>
                                    <Link
                                      onClick={ClickHandler}
                                      to="/courses/machine-learning"
                                    >
                                      Machine Learning for Kids
                                    </Link>
                                  </li>
                                </ul>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                    </li>

                    {/* About Us Dropdown */}
                    <li className="dropdown">
                      <Link
                        onClick={ClickHandler}
                        className="nav-link"
                        to="/"
                        id="company_submenu"
                        role="button"
                        data-bs-toggle="dropdown"
                        aria-expanded="false"
                      >
                        About Us
                      </Link>
                      <div
                        className="dropdown-menu mega_menu_wrapper"
                        aria-labelledby="company_submenu"
                      >
                        <div className="container">
                          <div className="row">
                            <div className="col-lg-9">
                              <div className="megamenu_pages_wrapper mb-5">
                                <div className="row">{/* your content */}</div>
                                <p
                                  className="career_link m-0"
                                  style={{ paddingLeft: "20px" }}
                                >
                                  Looking for new career?{" "}
                                  <Link
                                    onClick={ClickHandler}
                                    to="/"
                                    className="hiringLink"
                                  >
                                    We’re Hiring
                                  </Link>
                                </p>
                              </div>
                            </div>
                            <div className="col-lg-3">
                              <div className="site_author bg-primary">
                                <div className="author_box">
                                  <div className="author_image bg-light">
                                    <img src={icon10} alt="Site Author" />
                                  </div>
                                  <div className="author_box_content">
                                    <h3 className="author_name text-white">
                                      Kennedy Odoyo
                                    </h3>
                                    <span className="author_designation text-white">
                                      CEO At Code254
                                    </span>
                                  </div>
                                </div>
                                <p className="mb-0 text-white small">
                                  As CEO at Code254, I’m passionate about teaching
                                  coding in schools across Kenya. We aim to empower
                                  students with real-world tech skills, practical
                                  projects, and a path to build innovative solutions
                                  confidently.
                                </p>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                    </li>

                    <li>
                      <Link onClick={ClickHandler} to="/contact">
                        Talk to Us
                      </Link>
                    </li>
                  </ul>
                </div>
              </nav>
            </div>

            {/* Right Buttons & Profile */}
            <div className="col-xl-3 col-lg-3 col-5">
              <ul className="header_btns_group unordered_list justify-content-end">
                <li>
                  <button
                    className="mobile_menu_btn"
                    onClick={() => setMobailState(!mobailActive)}
                    type="button"
                  >
                    <i className="far fa-bars"></i>
                  </button>
                </li>

                <li>
                  <Link
                    onClick={(e) => {
                      e.preventDefault();
                      setShowDonateModal(true);
                    }}
                    className="btn btn-outline-light"
                    to="#"
                  >
                    <span className="btn_label" data-text="Donate">
                      Donate
                    </span>
                    <span className="btn_icon">
                      <i className="fa-solid fa-arrow-up-right"></i>
                    </span>
                  </Link>
                </li>

                {/* Profile Dropdown */}
                <li
                  ref={dropdownRef}
                  style={{
                    display: "flex",
                    gap: "12px",
                    alignItems: "center",
                    position: "relative",
                  }}
                >
                  {user ? (
                    <>
                      <img
                        src={user.photoURL || icon10}
                        alt="User Avatar"
                        onClick={() => setDropdownOpen((prev) => !prev)}
                        style={{
                          width: "40px",
                          height: "40px",
                          borderRadius: "50%",
                          cursor: "pointer",
                          border: "2px solid #0c55db",
                          objectFit: "cover",
                        }}
                      />
                      {dropdownOpen && (
                        <ul
                          style={{
                            position: "absolute",
                            top: "50px",
                            right: 0,
                            background: "#fff",
                            border: "1px solid #ddd",
                            borderRadius: "8px",
                            width: "150px",
                            listStyle: "none",
                            padding: "10px 0",
                            zIndex: 1000,
                          }}
                        >
                          <li>
                            <Link
                              to="/dashboard"
                              onClick={() => setDropdownOpen(false)}
                              style={{
                                display: "block",
                                padding: "8px 20px",
                                color: "#000",
                                textDecoration: "none",
                              }}
                            >
                              Dashboard
                            </Link>
                          </li>
                          <li>
                            <Link
                              to="/profile"
                              onClick={() => setDropdownOpen(false)}
                              style={{
                                display: "block",
                                padding: "8px 20px",
                                color: "#000",
                                textDecoration: "none",
                              }}
                            >
                              Profile
                            </Link>
                          </li>
                          <li>
                            <button
                              onClick={handleLogout}
                              style={{
                                display: "block",
                                padding: "8px 20px",
                                width: "100%",
                                border: "none",
                                background: "none",
                                textAlign: "left",
                                cursor: "pointer",
                                color: "#000",
                              }}
                            >
                              Logout
                            </button>
                          </li>
                        </ul>
                      )}
                    </>
                  ) : (
                    <>
                      <Link onClick={ClickHandler} to="/login" style={loginStyle}>
                        Log In
                      </Link>
                      <Link onClick={ClickHandler} to="/Register" style={signupStyle}>
                        Sign Up
                      </Link>
                    </>
                  )}
                </li>
              </ul>
            </div>
          </div>
        </div>

        {/* Mobile Menu */}
        <div className="mobail-wrap">
          <div className={`mobail-menu ${mobailActive ? "active" : ""}`}>
            <div className="xb-header-menu-scroll">
              <div
                className="xb-menu-close xb-hide-xl xb-close"
                onClick={() => setMobailState(!mobailActive)}
              ></div>
              <nav className="xb-header-nav">
                <MobileMenu />
              </nav>
            </div>
          </div>
          <div
            className="xb-header-menu-backdrop"
            onClick={() => setMobailState(false)}
          ></div>
        </div>
      </div>

      {/* Donate Modal */}
      {showDonateModal && (
        <div
          className="donate_modal_overlay"
          onClick={() => setShowDonateModal(false)}
          style={{
            position: "fixed",
            top: 0,
            left: 0,
            width: "100%",
            height: "100%",
            background: "rgba(0,0,0,0.6)",
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
            zIndex: 2000,
            animation: "fadeIn 0.3s ease",
          }}
        >
          <div
            className="donate_modal_content"
            onClick={(e) => e.stopPropagation()}
            style={{
              background: "#fff",
              borderRadius: "20px",
              maxWidth: "700px",
              width: "90%",
              display: "flex",
              overflow: "hidden",
              boxShadow: "0 10px 40px rgba(0,0,0,0.25)",
              position: "relative",
              animation: "scaleIn 0.3s ease",
            }}
          >
            {/* Left Side: Text & Buttons */}
            <div
              style={{
                flex: 1,
                padding: "40px 30px",
                textAlign: "left",
                display: "flex",
                flexDirection: "column",
                justifyContent: "center",
                gap: "20px",
              }}
            >
              <h2 style={{ fontSize: "1.8rem", color: "#0c55db" }}>
                Support Our Mission
              </h2>
              <p style={{ color: "#555", fontSize: "1rem" }}>
                Help us teach coding in schools across Kenya. Choose your preferred
                payment method:
              </p>

              <div style={{ display: "flex", flexDirection: "column", gap: "15px" }}>
                {/* MPesa Button */}
                <button
                  onClick={() => {
                    alert("MPesa flow coming soon!");
                    triggerConfetti("#4CAF50"); // MPesa green confetti
                  }}
                  style={{
                    padding: "12px 20px",
                    borderRadius: "12px",
                    border: "none",
                    background: "linear-gradient(90deg, #4CAF50, #34A853)",
                    color: "#fff",
                    fontWeight: "600",
                    cursor: "pointer",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    gap: "8px",
                    transition: "transform 0.2s",
                  }}
                  onMouseEnter={(e) => (e.currentTarget.style.transform = "scale(1.05)")}
                  onMouseLeave={(e) => (e.currentTarget.style.transform = "scale(1)")}
                >
                  <img
                    src="https://upload.wikimedia.org/wikipedia/commons/4/4a/M-Pesa_logo.png"
                    alt="MPesa Logo"
                    style={{ width: "24px", height: "24px" }}
                  />
                  Pay with MPesa
                </button>

                {/* Card Button */}
                <button
                  onClick={() => {
                    alert("Card payment flow coming soon!");
                    triggerConfetti("#0c55db");
                  }}
                  style={{
                    padding: "12px 20px",
                    borderRadius: "12px",
                    border: "none",
                    background: "linear-gradient(90deg, #0c55db, #110fac)",
                    color: "#fff",
                    fontWeight: "600",
                    cursor: "pointer",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    gap: "8px",
                    transition: "transform 0.2s",
                  }}
                  onMouseEnter={(e) => (e.currentTarget.style.transform = "scale(1.05)")}
                  onMouseLeave={(e) => (e.currentTarget.style.transform = "scale(1)")}
                >
                  <i className="fa-solid fa-credit-card"></i>
                  Pay with Card
                </button>
              </div>
            </div>

            {/* Right Side: Image */}
            <div
              style={{
                flex: 1,
                background: "#0c55db",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                color: "#fff",
                padding: "30px",
              }}
            >
              <img
                src="https://images.unsplash.com/photo-1607441221956-bf3629231c8e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=MnwxMTk2ODR8MHwxfHJhbmRvbXx8fHx8fHx8MTY5OTk0OTQwMw&ixlib=rb-4.0.3&q=80&w=400"
                alt="Donate"
                style={{ borderRadius: "20px", width: "100%", objectFit: "cover" }}
              />
            </div>
          </div>
        </div>
      )}
    </header>
  );
};

export default Header;
