import { useState } from "react";
import "./Login.css";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../../contexts/authContext";
import HeroSection from "../../components/heroSection/HeroSection.jsx"

function Login() {
  const { login } = useAuth();
  const [error, setError] = useState(null);
  const navigate = useNavigate();
  async function handleSubmit(event) {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    const username = formData.get("username");
    const password = formData.get("password");

    console.log({ username, password });

    const result = await fetch("http://localhost:3000/api/auth/login", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ username, password }),
      credentials: "include",
    });
    const data = await result.json();
    console.log(data);
    if (result.status === 401) {
      setError(data.error);
    }
    login(data);
    navigate("/homepage");
  }
  return (
    <>
      <div id="login-page">
        <div id="hero-section-container">
          <HeroSection />
        </div>
        <form action="" id="login-form" onSubmit={handleSubmit}>
          <h2>LOGIN</h2>
          <input type="text" name="username" id="" placeholder="USERNAME" />
          <input type="password" name="password" id="" placeholder="PASSWORD" />
          <button type="submit">LOGIN</button>
          {error && <p className="errorMessage">{error}</p>}
        </form>
      </div>
    </>
  );
}

export default Login;
