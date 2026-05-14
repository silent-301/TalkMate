import React, { useState, useEffect } from "react";
import { 
  FaThLarge, FaSearch, FaHistory, 
  FaCog, FaSignOutAlt, FaKeyboard, 
  FaList, FaChevronRight 
} from "react-icons/fa";

import LiveTranslation from "./LiveTranslation";
import Conversations from "./Conversations";
import Settings from "./Settings";

const Dashboard = ({ setIsAuthenticated }) => {
  const [activeMenu, setActiveMenu] = useState("Dashboard");
  const [stats, setStats] = useState({ trans: 0, users: 0, acc: 0 });
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  useEffect(() => {
    const timer = setInterval(() => {
      setStats(prev => ({
        trans: prev.trans < 1247 ? prev.trans + 31 : 1247,
        users: prev.users < 89 ? prev.users + 3 : 89,
        acc: prev.acc < 98.7 ? +(prev.acc + 1.5).toFixed(1) : 98.7
      }));
    }, 40);
    return () => clearInterval(timer);
  }, []);

  const menuItems = [
    { label: "Dashboard", icon: <FaThLarge /> },
    { label: "Live Translation", icon: <FaSearch /> },
    { label: "Conversation Logs", icon: <FaHistory /> },
    { label: "Settings", icon: <FaCog /> },   
  ];

  return (
    <div className={`dash-container ${isSidebarOpen ? "sidebar-open" : ""}`}>
      
      {/* Mobile Menu Toggle */}
      <button 
        className="mobile-toggle" 
        onClick={() => setIsSidebarOpen(!isSidebarOpen)}
      >
        {isSidebarOpen ? "✕" : "☰"}
      </button>

      {/* Sidebar */}
      <aside className={`sidebar ${isSidebarOpen ? "open" : ""}`}>
        {/* Sidebar header / logo */}
        <div className="sidebar-header">
          <div className="logo-box animated-glow">🎤</div>
          <div className="logo-text fade-slide-in">
            <h3>TalkMate</h3>
            <p>AI Translation</p>
          </div>
        </div>

        {/* Navigation menu */}
        <nav className="nav-menu">
          {menuItems.map((item) => (
            <div 
              key={item.label}
              className={`nav-item ${activeMenu === item.label ? "active" : ""}`}
              onClick={() => {
                setActiveMenu(item.label);
                setIsSidebarOpen(false); // Close sidebar on selection (mobile)
              }}
            >
              {item.icon} <span>{item.label}</span>
              {activeMenu === item.label && (
                <FaChevronRight className="active-chevron" />
              )}
            </div>
          ))}
        </nav>

        {/* Footer */}
        <div className="sidebar-footer">
          <div 
            className="nav-item logout"
            onClick={() => setIsAuthenticated(false)}
          >
            <FaSignOutAlt /> <span>Logout</span>
          </div>
        </div>
      </aside>    

      {/* Main Content */}
      <main className="main-content">
        {/* Mobile Overlay */}
        {isSidebarOpen && (
          <div 
            className="mobile-overlay" 
            onClick={() => setIsSidebarOpen(false)}
          ></div>
        )}

        {/* ================= Dashboard Page ================= */}
        {activeMenu === "Dashboard" && (
          <>
            <header className="top-bar">
              <div className="title-section">
                <div className="mobile-logo-box">🎤</div>
                <h1>Dashboard</h1>
              </div>
              <div className="system-status">System Online</div>
            </header>

            <div className="stats-grid">
              <div className="stat-card">
                <div className="card-head">
                  <div className="icon-circle trans">🌐</div>
                  <span className="trend positive">+12%</span>
                </div>
                <div className="card-value">{stats.trans}</div>
                <div className="card-label">Total Translations</div>
              </div>

              <div className="stat-card">
                <div className="card-head">
                  <div className="icon-circle users">👥</div>
                  <span className="trend positive">+5%</span>
                </div>
                <div className="card-value">{stats.users}</div>
                <div className="card-label">Active Users</div>
              </div>

              <div className="stat-card">
                <div className="card-head">
                  <div className="icon-circle accuracy">🏅</div>
                  <span className="trend negative">-1.5%</span>
                </div>
                <div className="card-value">{stats.acc}%</div>
                <div className="card-label">Avg. Accuracy</div>
              </div>
            </div>

            <div className="bottom-grid">
              <div className="action-panel">
                <h3>⚡ Quick Actions</h3>

                <button 
                  className="action-row main-action"
                  onClick={() => setActiveMenu("Live Translation")}
                >
                  <FaKeyboard /> Start Translation 
                  <FaChevronRight className="arrow" />
                </button>

                <button 
                  className="action-row secondary-action"
                  onClick={() => setActiveMenu("Conversation Logs")}
                >
                  <div className="action-left">
                      <FaList className="action-icon" />
                      <span>View Translation Logs</span>
                  </div>
                  <FaChevronRight className="arrow" />
                </button>
              </div>

              <div className="activity-panel">
                <h3>🕒 Recent Activity</h3>

                <div className="activity-item">
                  <div className="activity-content">
                    <p>Hello, how are you?</p>
                    <span>Jan 14, 10:30 AM</span>
                  </div>
                </div>

                <div className="activity-item">
                  <div className="activity-content">
                    <p>Thank you for your help</p>
                    <span>Jan 14, 10:25 AM</span>
                  </div>
                </div>
              </div>
            </div>
          </>
        )}

        {/* ================= Live Translation Page ================= */}
        {activeMenu === "Live Translation" && (
          <LiveTranslation />
        )}

        {/* ================= Conversation Logs Page ================= */}
        {activeMenu === "Conversation Logs" && (
          <Conversations />
        )}

        {activeMenu === "Settings" && (
          <Settings />
        )}

      </main>
    </div>
  );
};

export default Dashboard;