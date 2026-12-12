import { useState } from "react";
import "./Login.css";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../../contexts/authContext";
import HeroSection from "../../components/heroSection/HeroSection.jsx";
import POSTHelperFunction from "../../util/helperFunctions/POSTHelperFunction.js";

function Login() {
  const { login } = useAuth();
  const [error, setError] = useState(null);
  const navigate = useNavigate();

  async function handleSubmit(event) {
    event.preventDefault();
    setError(null); // Resetuj prethodnu grešku

    const formData = new FormData(event.currentTarget);
    const username = formData.get("username");
    const password = formData.get("password");

    console.log("Šaljem podatke:", { username, password });

    try {
      // ŠALJEMO ČISTI OBJEKAT. POSTHelperFunction će sama uraditi JSON.stringify
      const result = await POSTHelperFunction(
        "http://localhost:3000/api/auth/login",
        { username, password }, // Promijenjeno sa usernameJSON na obične varijable
        {}
      );

      console.log("Uspješan odgovor sa servera:", result);
      
      // Ako server u slučaju greške vraća objekat sa poljem 'error'
      if (!result || result.error) {
        setError(result?.error || "Pogrešno korisničko ime ili lozinka.");
        return; // Prekidamo izvršavanje, ne idemo na login i navigate
      }

      // Ako je sve u redu, izvrši login i prebaci korisnika
      login(result);
      navigate("/homepage");

    } catch (err) {
      // Ovdje hvatamo greške koje baci POSTHelperFunction (npr. HTTP error! Status: 401)
      console.error("Greška pri prijavi:", err);
      setError("Pogrešno korisničko ime ili lozinka.");
    }
  }

  return (
    <>
      <div id="login-page">
        <div id="hero-section-container">
          <HeroSection />
        </div>
        <form id="login-form" onSubmit={handleSubmit}>
          <h2>LOGIN</h2>
          <input type="text" name="username" placeholder="USERNAME" required />
          <input type="password" name="password" placeholder="PASSWORD" required />
          <button type="submit">LOGIN</button>
          {error && <p className="errorMessage">{error}</p>}
        </form>
      </div>
    </>
  );
}

export default Login;
