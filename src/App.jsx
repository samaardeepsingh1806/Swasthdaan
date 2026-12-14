import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Header from "./components/Header";
import Footer from "./components/Footer";
import Home from "./pages/Home";
import About from "./pages/About";
import RegisterDonor from "./pages/RegisterDonor";
import RequestOrgan from "./pages/RequestOrgan";
import Login from "./pages/Login";
import DonorDashboard from "./pages/DonorDashboard";
import AdminDashboard from "./pages/AdminDashboard";
import HospitalDashboard from "./pages/HospitalDashboard";

export default function App() {
  return (
    <Router>
      <Header />
      <main className="min-h-screen bg-white">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/donor-registration" element={<RegisterDonor />} />
          <Route path="/request-organ" element={<RequestOrgan />} />
          <Route path="/login" element={<Login />} />
          <Route path="/dashboard" element={<DonorDashboard />} />
          <Route path="/admin" element={<AdminDashboard />} />
          <Route path="/hospital-dashboard" element={<HospitalDashboard />} />
        </Routes>
      </main>
      <Footer />
    </Router>
  );
}
