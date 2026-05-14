// src/Login.jsx
import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { auth, db } from "./firebase";
import { createUserWithEmailAndPassword, signInWithEmailAndPassword } from "firebase/auth";
import { doc, setDoc } from "firebase/firestore";
import "./index.css";

const Login = ({ setIsAuthenticated }) => {
  const [isLogin, setIsLogin] = useState(true);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [name, setName] = useState(""); // Full name for signup
  const [loading, setLoading] = useState(false);

  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      let userCredential;

      if (isLogin) {
        // ✅ Login
        userCredential = await signInWithEmailAndPassword(auth, email, password);
      } else {
        // ✅ Signup
        userCredential = await createUserWithEmailAndPassword(auth, email, password);
        await setDoc(doc(db, "users", userCredential.user.uid), {
          fullName: name,
          email: email,
          uid: userCredential.user.uid
        });
      }

      // ✅ Update global auth state
      setIsAuthenticated(true);

      // ✅ Navigate to dashboard
      navigate("/dashboard", { replace: true });

    } catch (error) {
      console.error("Auth Error:", error.code);
      alert(error.message);
      setLoading(false);
    }
  };

  return (
    <div className="viewport">
      {/* --- BACKGROUND ANIMATIONS --- */}
      <div className="bg-extras">
        <div className="sphere pulse-1"></div>
        <div className="sphere pulse-2"></div>
        <div className="orbit-ring ring-lg"></div>
        <div className="orbit-ring ring-md">
          <div className="orbiting-dot"></div>
        </div>
        <div className="orbit-ring ring-sm"></div>
        <div className="particle p1"></div>
        <div className="particle p2"></div>
        <div className="particle p3"></div>
      </div>

      <div className="layout-container">
        {/* LEFT SIDE */}
        <div className="panel-left">
          <div className="logo-box levitate">
            <img
              src="https://cdn-icons-png.flaticon.com/512/2103/2103633.png"
              alt="Logo"
            />
          </div>

          <h1 className="brand-name shine-effect">TalkMate</h1>
          <p className="brand-tagline fade-up-text">AI Translation System</p>

          <p className="description fade-up-text-delayed">
            Experience real-time language translation powered by AI.
          </p>

          <div className="feature-list">
            <div className="feature-item stagger-1">
              <span className="icon-bg orange ripple">⚡</span>
              <span className="feature-text">Neural Translation Engine</span>
            </div>
            <div className="feature-item stagger-2">
              <span className="icon-bg cyan ripple">🧠</span>
              <span className="feature-text">AI-Powered Speech Recognition</span>
            </div>
            <div className="feature-item stagger-3">
              <span className="icon-bg pink ripple">🛡️</span>
              <span className="feature-text">Secure & Private Processing</span>
            </div>
          </div>
        </div>

        {/* RIGHT SIDE */}
        <div className="panel-right">
          <div className="auth-card floating-card">
            <div className="tab-container">
              <button
                className={`tab-btn ${isLogin ? "active" : ""}`}
                onClick={() => setIsLogin(true)}
              >
                Login
              </button>
              <button
                className={`tab-btn ${!isLogin ? "active" : ""}`}
                onClick={() => setIsLogin(false)}
              >
                Sign Up
              </button>
            </div>

            <form
              className="auth-form"
              key={isLogin ? "login" : "signup"}
              onSubmit={handleSubmit}
            >
              {/* FULL NAME ONLY FOR SIGNUP */}
              {!isLogin && (
                <div className="input-group slide-in-right">
                  <label>Full Name</label>
                  <div className="input-field">
                    <span className="field-icon">👤</span>
                    <input
                      type="text"
                      placeholder="Enter your Full name"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      required
                    />
                  </div>
                </div>
              )}

              {/* EMAIL */}
              <div className="input-group slide-in-right delay-1">
                <label>Email Address</label>
                <div className="input-field">
                  <span className="field-icon">✉️</span>
                  <input
                    type="email"
                    placeholder="Enter your Email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                  />
                </div>
              </div>

              {/* PASSWORD */}
              <div className="input-group slide-in-right delay-2">
                <label>{isLogin ? "Password" : "Create Password"}</label>
                <div className="input-field">
                  <span className="field-icon">{isLogin ? "🔒" : "🔑"}</span>
                  <input
                    type="password"
                    placeholder={isLogin ? "••••••••" : "Min 8 characters"}
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    required
                  />
                </div>
              </div>

              <div className="options-row fade-in">
                <label className="custom-checkbox">
                  <input type="checkbox" />
                  <span className="checkmark"></span>
                  {isLogin ? "Remember me" : "I agree to terms"}
                </label>

                {isLogin && (
                  <a href="#" className="forgot-link">
                    Forgot password?
                  </a>
                )}
              </div>

              <button
                type="submit"
                className={`main-btn ${!isLogin ? "cyan-grad" : "purple-grad"} pulse-hover`}
                disabled={loading}
              >
                {loading ? "Processing..." : isLogin ? "Access TalkMate" : "Create Account"} →
              </button>
            </form>

            <div className="divider">
              <span>OR</span>
            </div>

            <p className="footer-text">
              {isLogin ? "New here?" : "Joined before?"}
              <span className="link" onClick={() => setIsLogin(!isLogin)}>
                {isLogin ? " Create account" : " Login now"}
              </span>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Login;