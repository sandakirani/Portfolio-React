import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";
import HomePage from "./pages/Home";
import Certificates from "./pages/Certificates";
import Header from "./components/Header";
import Footer from "./components/Footer";

export default function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/home" element={<HomePage />} />
        <Route
          path="/certificates"
          element={
            <div className="min-h-screen bg-[#09090b] text-stone-100 flex flex-col">
              <Header />
              <main className="flex-1 pt-20">
                <Certificates />
              </main>
              <Footer />
            </div>
          }
        />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </Router>
  );
}
