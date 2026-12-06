import { BrowserRouter, Routes, Route, Link } from "react-router-dom";
import { useState } from "react";
import URLgenerator from "./components/URLgenerator";
import SocialQRgenerator from "./components/SocialQRgenerator";
import SocialProfilePage from "./pages/SocialProfilePage";
import Feedbackmodal from "./components/Feedbackmodal";

function Home() {
   const [showFeedback, setShowFeedback] =
    useState(false);
  
  return (
    <>
    <nav className="app-navigation">
       <div className="brand">
          <div className="brand-icon">▦</div>
          <span>Quick-QR/Link</span>
        </div>
        <div className="nav-page">
           <Link to="/">URL QR</Link>
          <Link to="/social-generator">Social QR</Link>
        </div>         
    </nav>       
      <URLgenerator />
      <footer className="app-footer">
        <div className="feedback-passage">
           <h3>We value your feedback!</h3>
          <p>
            Help us improve our QR & Link Generator.
          </p>
        </div>        
          <button
          className = "feedback-button"
          onClick={() => setShowFeedback(true)}
          >
          Click to Feedback
        </button>    
      </footer>

      {showFeedback && (
        <Feedbackmodal
          onClose={() => setShowFeedback(false)}      
        />
      )}  
    </>
  );
}

function SocialGenerator() {
   const [showFeedback, setShowFeedback] =
    useState(false);
  return (    
    <>
      <nav className="app-navigation">
         <div className="brand">
          <div className="brand-icon">▦</div>
          <span>Quick-QR/Link</span>
        </div>
        <div className="nav-page">
          <Link to="/" >URL QR</Link>
          <Link to="/social-generator" >Social QR</Link>
        </div>        
      </nav>

      <SocialQRgenerator />
      <footer className="app-footer">
        <div className="feedback-passage">
           <h3>We value your feedback!</h3>
          <p>
            Help us improve our QR & Link Generator.
          </p>
        </div>        
          <button
          className = "feedback-button"
          onClick={() => setShowFeedback(true)}
          >
          Click to Feedback
        </button>    
      </footer>

      {showFeedback && (
        <Feedbackmodal
          onClose={() => setShowFeedback(false)}      
        />
      )}
    </>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />

        <Route
          path="/social-generator"
          element={<SocialGenerator />}
        />

        <Route
          path="/social"
          element={<SocialProfilePage />}
        />

        <Route path="*" element={<Home />} />
      </Routes>
    </BrowserRouter>
  );
}