
import { useState } from "react";
import "../css/Feedbackmodal.css";

export default function Feedbackmodal({ onClose }) {
  const [loading, setLoading] = useState(true);

  const formUrl =
    "https://docs.google.com/forms/d/e/1FAIpQLScSqQ6ACXTQhuO6BcksBy_gIUQ5DYWoZV9IgHDi_B3bsqmXNA/viewform?embedded=true";

  return (
    <div className="feedback-overlay"
      onClick={onClose}>

      <div className="feedback-modal"
        onClick={(e) => e.stopPropagation()}>

        <button
          className="feedback-close"
          onClick={onClose}
        >
          ✕
        </button>

        {loading && <p>Loading feedback form...</p>}

        <iframe
          src={formUrl}
          title="User Feedback"
          width="100%"
          height="550"
          frameBorder="0"
          className="feedbackmodal-iframe"
          style={{overflow:"hidden"}}
          onLoad={() => setLoading(false)}
        >
          Loading...
        </iframe>

      </div>
    </div>
  );
}
