import { useState } from "react";
import "./AdminLogin.css";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../../contexts/authContext";
import HeroSection from "../../components/heroSection/HeroSection.jsx";
import POSTHelperFunction from "../../util/helperFunctions/POSTHelperFunction.js";

function AdminLogin() {
  const { login } = useAuth();
  const [error, setError] = useState(null);
  const navigate = useNavigate();
  async function handleSubmit(event) {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    const username = formData.get("username");
    const password = formData.get("password");

    console.log({ username, password });

    const data = await POSTHelperFunction(
      "http://localhost:3000/api/auth/admin-login",
      { username, password },
    );
    console.log(data);
    if (!data || data.error) {
      setError(data?.error || "INVALID CREDENTIALS");
      return;
    }
    login(data);
    navigate("/admin-panel");
  }
  return (
    <>
      <div id="admin-login-page">
        <div id="hero-section-container">
          <HeroSection />
        </div>
        <form action="" id="admin-login-form" onSubmit={handleSubmit}>
          <h2>ADMIN LOGIN</h2>
          <input type="text" name="username" id="" placeholder="USERNAME" />
          <input type="password" name="password" id="" placeholder="PASSWORD" />
          <button type="submit">LOGIN</button>
          {error && <p className="errorMessage">{error}</p>}
        </form>
      </div>
    </>
  );
}

export default AdminLogin;
