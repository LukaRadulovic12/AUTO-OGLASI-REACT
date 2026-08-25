import "./App.css";
import { Routes, Route } from "react-router-dom";
import Register from "./pages/register/Register.jsx";
import Login from "./pages/login/Login.jsx";
import HomepageImage from "./assets/images/2023-porsche-911-gt3-rs-1080.jpg";
import Homepage from "./pages/homepage/Homepage.jsx";
import { AuthProvider } from "./contexts/authContext.jsx";
import Navigation from "./navigation/Navigation.jsx";

function App() {
  return (
    <>
      <AuthProvider>
        <Navigation />
        <Routes>
          <Route
            path="/"
            element={
              <>
                <div id="homepage-image-container">
                  <img src={HomepageImage} alt="" />
                </div>
              </>
            }
          ></Route>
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
