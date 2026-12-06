import { BrowserRouter, Routes, Route, Link } from "react-router-dom";
import URLgenerator from "./components/URLgenerator";
import SocialQRgenerator from "./components/SocialQRgenerator";
import SocialProfilePage from "./pages/SocialProfilePage";

function Home() {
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
    </>
  );
}

function SocialGenerator() {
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