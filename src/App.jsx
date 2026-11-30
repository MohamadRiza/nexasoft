import { Routes, Route } from "react-router-dom";
import Navbar from "./Components/Navbar";
import Home from "./Pages/Home";
import Footer from "./Components/Footer";
import Projects from "./Pages/Projects";
import About from "./Pages/About";
import Prices from "./Pages/Prices";
import Contact from "./Pages/Contact";
import ServiceDetail from "./Pages/ServiceDetail";
import NotFound from "./Pages/NotFound";
import ScrollToTop from "./Components/ScrollToTop";
import WhatsAppFloating from "./Components/WhatsAppFloating";

function App() {
  return (
    <div className="flex flex-col min-h-screen">
      <Navbar />
      <ScrollToTop />
      <main className="flex-grow">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/projects" element={<Projects />} />
          <Route path="/about" element={<About />} />
          <Route path="/prices" element={<Prices />} />
          <Route path="/contact" element={<Contact />} />
          <Route
            path="/services/web-development"
            element={<ServiceDetail slug="web-development" />}
          />
          <Route
            path="/services/pos-systems"
            element={<ServiceDetail slug="pos-systems" />}
          />
          <Route
            path="/services/mobile-apps"
            element={<ServiceDetail slug="mobile-apps" />}
          />
          <Route
            path="/services/offshore-development"
            element={<ServiceDetail slug="offshore-development" />}
          />
          <Route path="/404" element={<NotFound />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>
      <Footer />
      <WhatsAppFloating />
    </div>
  );
}

export default App;
