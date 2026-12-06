import { useState } from "react";
import QRCode from "react-qr-code";
import "../css/SocialQRgenerator.css";
import { encodeProfile } from "../utils/encodeProfile";


const platforms = [
  "Instagram",
  "Facebook",
  "YouTube",
  "LinkedIn",
  "WhatsApp",
  "X",
  "Telegram",
  "GitHub",
  "Website",
  "Custom",
];

const icons = {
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

export default function SocialQRgenerator() {
  const [profileName, setProfileName] = useState("");
  const [description, setDescription] = useState("");

  const [socialLinks, setSocialLinks] = useState([
    { platform: "Instagram", url: "" },
  ]);

  const [qrColor, setQrColor] = useState("#111827");
  const [qrBackground, setQrBackground] = useState("#ffffff");

  const [error, setError] = useState("");

  // Normalize user-entered URLs
  function normalizeURL(url) {
    const trimmed = url.trim();

    if (!trimmed) return "";

    const normalized = /^https?:\/\//i.test(trimmed)
      ? trimmed
      : `https://${trimmed}`;

    try {
      const parsed = new URL(normalized);

      if (!["http:", "https:"].includes(parsed.protocol)) {
        return null;
      }

      if (!parsed.hostname.includes(".")) {
        return null;
      }

      return parsed.href;
    } catch {
      return null;
    }
  }

  // Update a particular social link
  function updateLink(index, field, value) {
    setSocialLinks((previous) =>
      previous.map((link, i) =>
        i === index
          ? { ...link, [field]: value }
          : link
      )
    );

    setError("");
  }

  // Add another social link
  function addLink() {
    // if (socialLinks.length >= 5) {
    //   setError("You can add a maximum of 5 links.");
    //   return;
    // }

    setSocialLinks((previous) => [
      ...previous,
      { platform: "Website", url: "" },
    ]);

    setError("");
  }

  // Remove a social link
  function removeLink(index) {
    setSocialLinks((previous) =>
      previous.filter((_, i) => i !== index)
    );

    setError("");
  }

  // Validate and create profile
  function validateProfile() {
    if (!profileName.trim()) {
        return {
        profile: null,
        error: "Please enter your profile name.",
        };
    }

    const filledLinks = socialLinks.filter(
      (link) => link.url.trim() !== ""
    );

    if (filledLinks.length === 0) {
       return {
      profile: null,
      error: "Please enter at least one social media URL.",
    };
    }

    const formattedLinks = [];

    for (const link of filledLinks) {
      const normalizedURL = normalizeURL(link.url);

      if (!normalizedURL) {
         return {
            profile: null,
            error: `Please enter a valid URL for ${link.platform}.`,
        };
      }

      formattedLinks.push({
        platform: link.platform,
        url: normalizedURL,
      });
    }

    // Check duplicate URLs
    const uniqueURLs = new Set(
    formattedLinks.map((link) => link.url)
  );

  if (uniqueURLs.size !== formattedLinks.length) {
    return {
      profile: null,
      error: "Duplicate URLs are not allowed.",
    };
  }

    return {
        profile: {
        name: profileName.trim(),
        description: description.trim(),
        links: formattedLinks,
        },
        error: "",
    };
  }

  // Create destination URL
  function getSocialURL() {
    const result = validateProfile();

    if (!result.profile) {
        return "";
    }

    // const encoded = encodeProfile(result.profile);
     const json = JSON.stringify(result.profile);
    const encoded = encodeProfile(result.profile);

    console.log("Original JSON length:", json.length);
    console.log("Compressed length:", encoded.length);

    return `${window.location.origin}/social#${encoded}`;
  }

  // Download QR as PNG
  async function downloadQR() {
    const result = validateProfile();

    if (!result.profile) {
    setError(result.error);
    return;
    }

    const socialURL =
    `${window.location.origin}/social#${encodeProfile(result.profile)}`;

    const svg = document.getElementById("social-qr-svg");

    if (!svg) {
      setError("QR code is not available.");
      return;
    }

    try {
      const svgClone = svg.cloneNode(true);

      svgClone.setAttribute("xmlns", "http://www.w3.org/2000/svg");

      const svgData = new XMLSerializer().serializeToString(svgClone);

      const svgBlob = new Blob([svgData], {
        type: "image/svg+xml;charset=utf-8",
      });

      const svgURL = URL.createObjectURL(svgBlob);

      const image = new Image();

      image.onload = () => {
        const canvas = document.createElement("canvas");

        canvas.width = 1000;
        canvas.height = 1000;

        const context = canvas.getContext("2d");

        context.fillStyle = qrBackground;
        context.fillRect(0, 0, canvas.width, canvas.height);

        context.drawImage(
          image,
          50,
          50,
          900,
          900
        );

        URL.revokeObjectURL(svgURL);

        canvas.toBlob((blob) => {
          if (!blob) {
            setError("Unable to download QR image.");
            return;
          }

          const downloadURL = URL.createObjectURL(blob);
          const anchor = document.createElement("a");

          anchor.href = downloadURL;
          anchor.download = "QuickQR-Social.png";

          anchor.click();

          URL.revokeObjectURL(downloadURL);
        }, "image/png");
      };

      image.onerror = () => {
        URL.revokeObjectURL(svgURL);
        setError("Unable to convert QR code to PNG.");
      };

      image.src = svgURL;
    } catch {
      setError("Something went wrong while downloading.");
    }
  }

  // Preview URL (only valid if form has valid details)
  const previewURL = getSocialURL();

  return (
    <div className="social-generator">

      <div className="social-generator-header">
        <h1>Social QR/Link Generator</h1>
        <p>
          Create one QR code for all your social media profiles.
        </p>
      </div>

      <div className="social-generator-layout">

        {/* Form */}
        <div className="social-form-card">

          <h2>Your Profile</h2>

          <div className="form-group">
            <label htmlFor="profileName">
              Profile Name *
            </label>

            <input
              id="profileName"
              type="text"
              placeholder="Enter your name"
              maxLength={60}
              value={profileName}
              onChange={(e) => {
                setProfileName(e.target.value);
                setError("");
              }}
            />
          </div>

          <div className="form-group">
            <label htmlFor="profileDescription">
              Description
            </label>

            <textarea
              id="profileDescription"
              placeholder="Tell people a little about yourself..."
              maxLength={160}
              rows={3}
              value={description}
              onChange={(e) => {
                setDescription(e.target.value);
                setError("");
              }}
            />
          </div>

          <div className="social-links-heading">
            <h2>Social Links</h2>

            <span>
              {socialLinks.length}/5
            </span>
          </div>

          {socialLinks.map((link, index) => (
            <div className="social-input-card" key={index}>

              <div className="social-input-header">
                <span>
                  {icons[link.platform] || "🔗"} Link {index + 1}
                </span>

                {socialLinks.length > 1 && (
                  <button
                    type="button"
                    className="remove-link-button"
                    onClick={() => removeLink(index)}
                  >
                    Remove
                  </button>
                )}
              </div>

              <div className="form-group">
                <label>Platform</label>

                <select
                  value={link.platform}
                  onChange={(e) =>
                    updateLink(
                      index,
                      "platform",
                      e.target.value
                    )
                  }
                >
                  {platforms.map((platform) => (
                    <option key={platform} value={platform}>
                      {icons[platform]} {platform}
                    </option>
                  ))}
                </select>
              </div>

              <div className="form-group">
                <label>Profile URL</label>

                <input
                  type="url"
                  placeholder="https://..."
                  value={link.url}
                  onChange={(e) =>
                    updateLink(index, "url", e.target.value)
                  }
                />
              </div>

            </div>
          ))}

          {(
            <button
              type="button"
              className="add-link-button"
              onClick={addLink}
            >
              + Add another social link
            </button>
          )}

          {/* QR colors */}
          <h2 className="customization-heading">
            QR Customization
          </h2>

          <div className="color-settings">

            <div className="color-setting">
              <label htmlFor="qrColor">
                QR Color
              </label>

              <input
                id="qrColor"
                type="color"
                value={qrColor}
                onChange={(e) => setQrColor(e.target.value)}
              />
            </div>

            <div className="color-setting">
              <label htmlFor="qrBackground">
                Background
              </label>

              <input
                id="qrBackground"
                type="color"
                value={qrBackground}
                onChange={(e) =>
                  setQrBackground(e.target.value)
                }
              />
            </div>

          </div>

          {error && (
            <div className="social-form-error">
              {error}
            </div>
          )}

        </div>

        {/* QR Preview */}
        <div className="social-qr-card">

          <h2>QR Preview</h2>

          <div className="social-qr-preview">

            {previewURL ? (
              <QRCode
                id="social-qr-svg"
                value={previewURL}
                size={220}
                bgColor={qrBackground}
                fgColor={qrColor}
                level="M"
              />
            ) : (
              <div className="qr-placeholder">
                <span>▦</span>
                <p>Enter your details to generate QR</p>
              </div>
            )}

          </div>

          <p className="qr-preview-hint">
            Scan this code to open your social profile.
          </p>

          <button
            type="button"
            className="download-qr-button"
            onClick={downloadQR}
            disabled={!previewURL}
          >
            Download QR as PNG
          </button>

          {previewURL && (
            <button
              type="button"
              className="copy-url-button"
              onClick={() =>
                navigator.clipboard.writeText(previewURL)
              }
            >
              Copy Profile URL
            </button>
          )}

        </div>

      </div>
    </div>
  );
}