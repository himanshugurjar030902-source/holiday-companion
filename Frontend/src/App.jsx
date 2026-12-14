import {
  BrowserRouter,
  Routes,
  Route,
  useLocation
} from "react-router-dom";

import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import Subscription from "./components/Subscription";

// Pages
import Home from "./pages/Home";
import Login from "./pages/Login";
import Register from "./pages/Register";
import About from "./pages/About";
import CreateTrip from "./pages/CreateTrip";
import FindCompanion from "./pages/FindCompanion";
import TravelProfile from "./pages/TravelProfile";
import Contact from "./pages/Contact";
import Dashboard from "./pages/Dashboard";
import MyTrips from "./pages/MyTrips";
import MyConnections from "./pages/MyConnections";
import Notifications from "./pages/Notifications";
import ForgotPassword from "./pages/ForgotPassword";
import NotFound from "./pages/NotFound";
import FAQ from "./pages/FAQ";
import PrivacyPolicy from "./pages/PrivacyPolicy";
import TermsConditions from "./pages/TermsConditions";
import EditProfile from "./pages/EditProfile";
import SafetyGuidelines from "./pages/SafetyGuidelines";
import ReportUser from "./pages/ReportUser";
import Feedback from "./pages/Feedback";

import "./App.css";


function AppLayout() {

  const location = useLocation();

  // Hide Navbar and Footer on authentication pages
  const hideNavbarFooter = [
    "/login",
    "/register",
    "/forgot-password"
  ].includes(location.pathname);

  return (
    <>

      {/* Navbar */}
      {!hideNavbarFooter && <Navbar />}

      {/* Main Routes */}
      <Routes>

        {/* Home Page */}
        <Route path="/" element={<Home />} />

        {/* Authentication */}
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/forgot-password" element={<ForgotPassword />} />

        {/* Main Pages */}
        <Route path="/about" element={<About />} />
        <Route path="/create-trip" element={<CreateTrip />} />
        <Route path="/find-companion" element={<FindCompanion />} />
        <Route path="/travel-profile" element={<TravelProfile />} />
        <Route path="/subscription" element={<Subscription />} />
       <Route path="/subscription" element={<Subscription />} />
        <Route path="/contact" element={<Contact />} />

        {/* User Dashboard */}
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/my-trips" element={<MyTrips />} />
        <Route path="/my-connections" element={<MyConnections />} />
        <Route path="/notifications" element={<Notifications />} />
        <Route path="/edit-profile" element={<EditProfile />} />

        {/* Other Pages */}
        <Route path="/faq" element={<FAQ />} />
        <Route path="/privacy-policy" element={<PrivacyPolicy />} />
        <Route path="/terms-conditions" element={<TermsConditions />} />
        <Route path="/safety-guidelines" element={<SafetyGuidelines />} />
        <Route path="/report-user" element={<ReportUser />} />
        <Route path="/feedback" element={<Feedback />} />

        {/* 404 */}
        <Route path="*" element={<NotFound />} />

      </Routes>

      {/* Footer */}
      {!hideNavbarFooter && <Footer />}

    </>
  );
}


// Main App
function App() {

  return (
    <BrowserRouter>
      <AppLayout />
    </BrowserRouter>
  );

}

export default App;