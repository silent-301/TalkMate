import React, { useState, useEffect } from "react";
import { auth, db } from "./firebase";
import { doc, getDoc, setDoc } from "firebase/firestore";

const Settings = () => {

  const [theme, setTheme] = useState("Dark");
  const [notifications, setNotifications] = useState(true);
  const [language, setLanguage] = useState("English");
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(false);

  const user = auth.currentUser;

  // ✅ Load settings from Firestore
  useEffect(() => {
    const loadSettings = async () => {
      if (!user) return;

      const docRef = doc(db, "users", user.uid);
      const docSnap = await getDoc(docRef);

      if (docSnap.exists()) {
        const data = docSnap.data();
        setTheme(data.theme || "Dark");
        setNotifications(data.notifications ?? true);
        setLanguage(data.language || "English");
        setFullName(data.fullName || "");
        setEmail(data.email || user.email);
      }
    };

    loadSettings();
  }, [user]);

  // ✅ Save to Firestore
  const handleSave = async () => {
    if (!user) return;

    setLoading(true);

    try {
      await setDoc(doc(db, "users", user.uid), {
        fullName,
        email,
        theme,
        notifications,
        language,
      }, { merge: true });

      alert("Settings Saved Successfully ✅");
    } catch (error) {
      console.error("Error saving settings:", error);
      alert("Error saving settings ❌");
    }

    setLoading(false);
  };

  return (
    <div className="settings-container">

      <div className="settings-header">
        <h2>Settings ⚙️</h2>
        <p>Manage your application preferences</p>
      </div>

      <div className="settings-card">

        {/* Profile */}
        <div className="setting-group">
          <h3>👤 Profile</h3>

          <div className="input-group">
            <label>Full Name</label>
            <input
              type="text"
              value={fullName}
              onChange={(e) => setFullName(e.target.value)}
            />
          </div>

          <div className="input-group">
            <label>Email Address</label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
          </div>
        </div>

        {/* Language */}
        <div className="setting-group">
          <h3>🌍 Language Preferences</h3>
          <div className="input-group">
            <label>Default Language</label>
            <select
              value={language}
              onChange={(e) => setLanguage(e.target.value)}
            >
              <option>English</option>
              <option>Chinese</option>
            </select>
          </div>
        </div>

        {/* Notifications */}
        <div className="setting-group">
          <h3>🔔 Notifications</h3>
          <div className="toggle-row">
            <span>Enable Notifications</span>
            <input
              type="checkbox"
              checked={notifications}
              onChange={() => setNotifications(!notifications)}
            />
          </div>
        </div>

        {/* Theme */}
        <div className="setting-group">
          <h3>🎨 Appearance</h3>

          <label>
            <input
              type="radio"
              checked={theme === "Dark"}
              onChange={() => setTheme("Dark")}
            />
            Dark Mode
          </label>

          <label>
            <input
              type="radio"
              checked={theme === "Light"}
              onChange={() => setTheme("Light")}
            />
            Light Mode
          </label>
        </div>

        <button className="save-btn" onClick={handleSave} disabled={loading}>
          {loading ? "Saving..." : "💾 Save Changes"}
        </button>

      </div>
    </div>
  );
};

export default Settings;