import { useState } from "react";
import QRCode from "react-qr-code";
import "../App.css";

function URLgenerator() {
  const [url, setUrl] = useState("");
  const [qrValue, setQrValue] = useState("");
  const [qrColor, setQrColor] = useState("#111827");
  const [bgColor, setBgColor] = useState("#ffffff");
  const [qrSize, setQrSize] = useState(256);
  const [error, setError] = useState("");

  // Validate URL
  const handleGenerate = () => {
    setError("");

    if (!url.trim()) {
      setError("Please enter a URL.");
      return;
    }

    let formattedUrl = url.trim();

    // Automatically add https:// if missing
    if (!/^https?:\/\//i.test(formattedUrl)) {
      formattedUrl = `https://${formattedUrl}`;
    }

    try {
      const parsedUrl = new URL(formattedUrl);

      if (!["http:", "https:"].includes(parsedUrl.protocol)) {
        setError("Only HTTP and HTTPS URLs are supported.");
        return;
      }

      setQrValue(parsedUrl.href);
      setUrl(formattedUrl);
    } catch {
      setError("Please enter a valid URL.");
    }
  };

  // Download QR code as PNG
  const handleDownload = () => {
    const svg = document.getElementById("qr-code-svg");

    if (!svg) {
      setError("Generate a QR code before downloading.");
      return;
    }

    const svgClone = svg.cloneNode(true);

    svgClone.setAttribute("width", qrSize);
    svgClone.setAttribute("height", qrSize);
    svgClone.setAttribute("xmlns", "http://www.w3.org/2000/svg");

    const svgData = new XMLSerializer().serializeToString(svgClone);

    const svgBlob = new Blob([svgData], {
      type: "image/svg+xml;charset=utf-8",
    });

    const svgUrl = URL.createObjectURL(svgBlob);
    const image = new Image();

    image.onload = () => {
      const canvas = document.createElement("canvas");

      // Export at 2x resolution for a sharper PNG
      const scale = 2;

      canvas.width = qrSize * scale;
      canvas.height = qrSize * scale;

      const context = canvas.getContext("2d");

      context.fillStyle = bgColor;
      context.fillRect(0, 0, canvas.width, canvas.height);

      context.drawImage(
        image,
        0,
        0,
        canvas.width,
        canvas.height
      );

      const pngUrl = canvas.toDataURL("image/png");

      const link = document.createElement("a");
      link.href = pngUrl;
      link.download = "qr-code.png";

      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);

      URL.revokeObjectURL(svgUrl);
    };

    image.onerror = () => {
      setError("Unable to download QR code. Please try again.");
      URL.revokeObjectURL(svgUrl);
    };

    image.src = svgUrl;
  };

  // Reset all settings
  const handleReset = () => {
    setUrl("");
    setQrValue("");
    setQrColor("#111827");
    setBgColor("#ffffff");
    setQrSize(256);
    setError("");
  };

  const isValid = Boolean(qrValue);

  return (
    <div className="app">
      {/* Header */}
      <header className="header">
        <div className="brand">
          <div className="brand-icon">▦</div>
          <span>QuickQR</span>
        </div>
      </header>

      {/* Main Content */}
      <main className="main-container">
        <section className="hero">
          <h1>
            Create your <span>QR Code</span>
          </h1>

          <p>
            Turn any website link into a QR code.
            Customize it and download it instantly.
          </p>
        </section>

        <div className="generator">
          {/* Left panel */}
          <section className="settings-panel">
            <div className="section-heading">
              <h2>QR Settings</h2>
              <p>Enter a URL and customize your QR code.</p>
            </div>

            {/* URL Input */}
            <div className="form-group">
              <label htmlFor="url">Website URL</label>

              <div className="url-input-wrapper">
                <span className="url-icon">↗</span>

                <input
                  id="url"
                  type="text"
                  placeholder="https://example.com"
                  value={url}
                  onChange={(e) => {
                    setUrl(e.target.value);
                    setError("");
                  }}
                  onKeyDown={(e) => {
                    if (e.key === "Enter") {
                      handleGenerate();
                    }
                  }}
                />
              </div>

              <small>
                Enter your website link.
              </small>
            </div>

            <button
              className="generate-button"
              onClick={handleGenerate}
            >
              Generate QR Code
              <span>→</span>
            </button>

            {error && <div className="error-message">{error}</div>}

            {/* Customization */}
            <div className="customization">
              <h3>Customize Appearance</h3>

              {/* QR color */}
              <div className="color-settings">
                <div className="color-setting">
                  <label htmlFor="qrColor">QR Color</label>

                  <div className="color-picker">
                    <input
                      id="qrColor"
                      type="color"
                      value={qrColor}
                      onChange={(e) => setQrColor(e.target.value)}
                    />

                    <span>{qrColor.toUpperCase()}</span>
                  </div>
                </div>

                {/* Background color */}
                <div className="color-setting">
                  <label htmlFor="bgColor">Background</label>

                  <div className="color-picker">
                    <input
                      id="bgColor"
                      type="color"
                      value={bgColor}
                      onChange={(e) => setBgColor(e.target.value)}
                    />

                    <span>{bgColor.toUpperCase()}</span>
                  </div>
                </div>
              </div>

              {/* QR Size */}
              <div className="size-setting">
                <div className="size-header">
                  <label htmlFor="qrSize">QR Code Size</label>
                  <span className="size-value">{qrSize}px</span>
                </div>

                <input
                  id="qrSize"
                  type="range"
                  min="128"
                  max="512"
                  step="16"
                  value={qrSize}
                  onChange={(e) => setQrSize(Number(e.target.value))}
                />

                <div className="range-labels">
                  <span>128px</span>
                  <span>512px</span>
                </div>
              </div>
            </div>

            <button
              className="reset-button"
              onClick={handleReset}
            >
              ↺ Reset settings
            </button>
          </section>

          {/* Right panel */}
          <section className="preview-panel">
            <div className="preview-heading">
              <h2>QR Preview</h2>
              <span className={`status ${isValid ? "active" : ""}`}>
                {isValid ? "Generated" : "Waiting"}
              </span>
            </div>

            <div className="qr-preview-area">
              {isValid ? (
                <div
                  className="qr-wrapper"
                  style={{
                    backgroundColor: bgColor,
                    padding: 16,
                  }}
                >
                  <QRCode
                    id="qr-code-svg"
                    value={qrValue}
                    size={qrSize}
                    fgColor={qrColor}
                    bgColor={bgColor}
                    level="H"
                  />
                </div>
              ) : (
                <div className="empty-preview">
                  <div className="empty-qr-icon">
                    <div className="qr-pattern">
                      <span />
                      <span />
                      <span />
                      <span />
                    </div>
                  </div>

                  <h3>Your QR code will appear here</h3>
                  <p>Enter a URL and click Generate QR Code.</p>
                </div>
              )}
            </div>

            {/* QR Details */}
            {isValid && (
              <div className="qr-details">
                <div className="detail-row">
                  <span>Website</span>
                  <strong title={qrValue}>{qrValue}</strong>
                </div>

                <div className="detail-row">
                  <span>Dimensions</span>
                  <strong>{qrSize} × {qrSize}px</strong>
                </div>
              </div>
            )}

            {/* Download */}
            <button
              className="download-button"
              onClick={handleDownload}
              disabled={!isValid}
            >
              <span className="download-icon">↓</span>
              Download PNG
            </button>
          </section>
        </div>
      </main>
    </div>
  );
}

export default URLgenerator;