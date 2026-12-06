import { useEffect, useState } from "react";
import { decodeProfile } from "../utils/decodeProfile";
import "../css/SocialProfilePage.css";

const platformIcons = {
  Instagram: "📸",
  Facebook: "📘",
  YouTube: "▶️",
  LinkedIn: "💼",
  WhatsApp: "💬",
  X: "𝕏",
  Telegram: "✈️",
  GitHub: "💻",
  Website: "🌐",
  Custom: "🔗",
};

export default function SocialProfilePage() {
  const [profile, setProfile] = useState(null);
  const [error, setError] = useState("");

  useEffect(() => {
    const hash = window.location.hash.slice(1);

    if (!hash) {
      setError("No profile data found in this QR code.");
      return;
    }

    const decodedProfile = decodeProfile(hash);

    if (
      !decodedProfile ||
      !decodedProfile.name ||
      !Array.isArray(decodedProfile.links)
    ) {
      setError("This QR code contains invalid profile data.");
      return;
    }

    setProfile(decodedProfile);
  }, []);

  if (error) {
    return (
      <div className="social-page">
        <div className="social-card error-card">
          <h1>Oops!</h1>
          <p>{error}</p>
          <a href="/">Create a new QR code</a>
        </div>
      </div>
    );
  }

  if (!profile) {
    return (
      <div className="social-page">
        <div className="social-card">
          <p>Loading profile...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="social-page">
      <div className="social-card">

        <div className="profile-avatar">
          {profile.name.charAt(0).toUpperCase()}
        </div>

        <h1>{profile.name}</h1>

        {profile.description && (
          <p className="profile-description">
            {profile.description}
          </p>
        )}

        <div className="social-links">
          {profile.links.map((link, index) => (
            <a
              key={index}
              className="social-link"
              href={link.url}
              target="_blank"
              rel="noopener noreferrer"
            >
              <span className="social-icon">
                {platformIcons[link.platform] || "🔗"}
              </span>

              <span className="social-link-name">
                {link.platform}
              </span>

              <span className="social-arrow">↗</span>
            </a>
          ))}
        </div>

        <footer className="social-footer">
          Made with Quick-QR/Link
        </footer>

      </div>
    </div>
  );
}