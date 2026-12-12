import { useState } from "react";
import "./Register.css";
import { useNavigate } from "react-router-dom";
import HeroSection from "../../components/heroSection/HeroSection";
import { GETHelperFunction } from "../../util/helperFunctions/GETHelperFunction.js";
import POSTHelperFunction from "../../util/helperFunctions/POSTHelperFunction.js";

function Register() {
  const [error, setError] = useState(null);
  const [isUsernameFree, setIsUsernameFree] = useState(null);
  const [timeoutId, setTimeoutId] = useState(null);
  const navigate = useNavigate();
  async function handleSubmit(event) {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    const username = formData.get("username");
    const email = formData.get("email");
    const password = formData.get("password");

    const data = await POSTHelperFunction(
      "http://localhost:3000/api/auth/register",
      { username, email, password },
    );
    console.log(data);
    if (!data || data.error) {
      setError(data?.error || "UNEXPECTED ERROR");
      return;
    }

    navigate("/homepage");
  }
  async function handleChange(event) {
    const value = event.target.value;

    if (timeoutId) {
      clearTimeout(timeoutId);
    }

    if (!value.trim()) {
      setIsUsernameFree(null);
      return;
    }

    const newTimeoutId = setTimeout(async () => {
      try {
        const data = await GETHelperFunction(
          "http://localhost:3000/api/auth/is-username-free",
          { username: value },
        );

        setIsUsernameFree(data);
      } catch (error) {
        console.error("Greška pri proveri korisničkog imena:", error);
      }
    }, 1000);

    setTimeoutId(newTimeoutId);
  }
  return (
    <>
      <div id="register-page">
        <div id="hero-section-container">
          <HeroSection />
        </div>
        <form action="" id="register-form" onSubmit={handleSubmit}>
          <h2>REGISTER</h2>
          <input
            type="text"
            name="username"
            id=""
            placeholder="USERNAME"
            onChange={handleChange}
          />
          {isUsernameFree !== null && (
            <p className="errorMessage">
              {isUsernameFree ? "USERNAME IS FREE" : "USERNAME IS TAKEN"}
            </p>
          )}
          <input type="text" name="email" id="" placeholder="EMAIL" />
          <input type="password" name="password" id="" placeholder="PASSWORD" />
          <button type="submit">REGISTER</button>
          {error && <p className="errorMessage">{error}</p>}
        </form>
      </div>
    </>
  );
}

export default Register;
