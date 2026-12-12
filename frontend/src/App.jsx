import "./App.css";
import { Routes, Route } from "react-router-dom";
import Register from "./pages/register/Register.jsx";
import Login from "./pages/login/Login.jsx";
import Homepage from "./pages/homepage/Homepage.jsx";
import { AuthProvider } from "./contexts/authContext.jsx";
import Navigation from "./navigation/Navigation.jsx";
import HomepageElements from "./components/homepage/Homepage.jsx";
import AddOffer from "./pages/addOffer/AddOffer.jsx";
import AdminLogin from "./pages/adminLogin/AdminLogin.jsx";
import AdminPanel from "./pages/adminPanel/AdminPanel.jsx";
import AdminProfile from "./pages/adminProfile/AdminProfile.jsx";
import AdminOffers from "./pages/adminOffers/AdminOffers.jsx";

function App() {
  return (
    <>
      <AuthProvider>
        <Navigation />
        <Routes>
          <Route path="/" element={<HomepageElements />} />
          <Route path="add-offer" element={<AddOffer />} />
          <Route path="/admin-login" element={<AdminLogin />} />
          <Route path="/admin-panel" element={<AdminPanel />} />
          <Route path="/admin-profile" element={<AdminProfile />} />
          <Route path="/admin-offers" element={<AdminOffers />} />
          <Route
            path="/login"
            element={
              <>
                <Login />
              </>
            }
          />
          <Route
            path="/register"
            element={
              <>
                <Register />
              </>
            }
          />
          <Route
            path="/homepage"
            element={
              <>
                <Homepage />
              </>
            }
          />
        </Routes>
      </AuthProvider>
    </>
  );
}

export default App;
