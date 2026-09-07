import "./App.css";
import { Routes, Route } from "react-router-dom";
import Register from "./pages/register/Register.jsx";
import Login from "./pages/login/Login.jsx";
import Homepage from "./pages/homepage/Homepage.jsx";
import { AuthProvider } from "./contexts/authContext.jsx";
import Navigation from "./navigation/Navigation.jsx";
import HomepageElements from "./components/homepage/Homepage.jsx";

function App() {
  return (
    <>
      <AuthProvider>
        <Navigation />
        <Routes>
          <Route path="/" element={<HomepageElements />} />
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
