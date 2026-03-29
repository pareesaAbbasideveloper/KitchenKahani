// App.jsx
import React from "react";
import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import LandingPage from "./pages/LandingPage";
import SignInPage from "./pages/SignInPage";
import SignUpPage from "./pages/SignUpPage";
import UserDashboard from "./pages/UserDashboard";
import VendorDetails from "./pages/VendorDetails";
import VendorDiscovery from "./pages/VendorDiscovery";
import Preferences from "./pages/Preferences";
import FullMenu from "./pages/FullMenu";
import Checkout from "./pages/Checkout";
import ThankYou from "./pages/ThankYou";
import "./styles/globals.css";
// Vendor Pages Routes
import VendorSignup from "./pages/VendorSignup";
import VendorDashboard from "./pages/VendorDashboard";
import VendorMenu from "./pages/VendorMenu";
import VendorOrderDetails from "./pages/VendorOrderDetails";
import VendorLogin from "./pages/VendorLogin";
import VendorProfile from "./pages/VendorProfileSettings";
import VendorProfileSettings from "./pages/VendorProfileSettings"
import MapPicker from "./components/MapPicker";

function App() {
  const [userData, setUserData] = useState({
    name: "Rahul Sharma",
    email: "rahul.sharma@example.com",
    dietaryRestrictions: ["Vegetarian"],
    spiceLevel: "Medium",
    healthGoals: ["Weight Management"],
  });

  const handleUpdatePreferences = (newPreferences) => {
    setUserData((prev) => ({ ...prev, ...newPreferences }));
  };

  const handleAddToCart = (item) => {
    console.log("Added to cart:", item);
    // Implement cart logic
  };

  const handleSelectPlan = (plan, period, chefId) => {
    console.log("Selected plan:", plan, period, chefId);
    // Implement plan selection logic
  };

  const handleAddToFavorites = (chefId, isFavorite) => {
    console.log("Updated favorites:", chefId, isFavorite);
    // Implement favorites logic
  };

  return (
    <Router>
      <div className="App">
        <Routes>
          <Route path="/" element={<LandingPage />} />
          <Route path="/signin" element={<SignInPage />} />
          <Route path="/signup" element={<SignUpPage />} />
          <Route path="/userdashboard" element={<UserDashboard />} />
          {/* Add back the vendor-details route */}
          <Route path="/vendor-details" element={<VendorDetails />} />
          <Route path="/vendor-discovery" element={<VendorDiscovery />} />
          <Route path="/fullmenu" element={<FullMenu />} />
          <Route
            path="/userdashboard"
            element={
              <UserDashboard
                userData={userData}
                onUpdateProfile={handleUpdatePreferences}
                onUpdatePreferences={handleUpdatePreferences}
              />
            }
          />
          <Route
            path="/vendor-discovery"
            element={
              <VendorDiscovery
                userData={userData}
                onUpdatePreferences={handleUpdatePreferences}
                onAddToCart={handleAddToCart}
                onSelectPlan={handleSelectPlan}
                onAddToFavorites={handleAddToFavorites}
              />
            }
          />
          <Route
            path="/vendor/:id"
            element={
              <VendorDetails
                onAddToCart={handleAddToCart}
                onAddToFavorites={handleAddToFavorites}
              />
            }
          />
          <Route
            path="/preferences"
            element={
              <Preferences
                userData={userData}
                onUpdatePreferences={handleUpdatePreferences}
              />
            }
          />
          <Route path="/checkout" element={<Checkout />} />
          <Route path="/thank-you" element={<ThankYou />} />
          // Inside your Router component, add these routes:
          <Route path="/vendor-signup" element={<VendorSignup />} />
          <Route path="/vendor-dashboard" element={<VendorDashboard />} />
          <Route path="/vendor/menu" element={<VendorMenu />} />
          <Route
            path="/vendor/orders/:orderId"
            element={<VendorOrderDetails />}
          />
          <Route path="/vendor-login" element={<VendorLogin />} />
          <Route path="/vendor-profile" element={<VendorProfile />} />
          <Route
            path="/vendor-profile-settings"
            element={<VendorProfileSettings />}
          />
          <Route
            path="/mappicker"
            element={<MapPicker />}
          />
        </Routes>
      </div>
    </Router>
  );
}

export default App;
