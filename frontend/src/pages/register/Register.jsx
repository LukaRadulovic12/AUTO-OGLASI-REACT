import { useState } from "react";
import "./Register.css";
import RegisterImage from "../../assets/images/2023-porsche-911-gt3-rs-1080.jpg";
import { useNavigate } from "react-router-dom";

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

    const result = await fetch("http://localhost:3000/api/auth/register", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ username, email, password }),
      credentials: "include",
    });
    const data = await result.json();
    console.log(data);
    if (result.status >= 400 && result.status < 500) {
      setError(data.error);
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
        const response = await fetch(
          `http://localhost:3000/api/auth/is-username-free?username=${value}`,
        );
        const data = await response.json();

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
        <div id="register-image-container">
          <img src={RegisterImage} alt="" />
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
