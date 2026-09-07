import { Link } from "react-router-dom";
import "./Navigation.css";
import { useAuth } from "../contexts/authContext";
import LogOutButton from "../components/logoutButton/LogOutButton";

function Navigation() {
  const { getUser } = useAuth();
  return (
    <nav id="main-navigation">
      {getUser() ? (
        <>
          <Link to="/">
            <h1>DOBRODOSLI NA AUTO OGLASE REACT</h1>
          </Link>
          <LogOutButton />
        </>
      ) : (
        <>
          <div id="main-navigation-logo-container">
            <Link to="/">
              <h1>DOBRODOSLI NA AUTO OGLASE REACT</h1>
            </Link>
          </div>
          <Link to="/register">
            <h1>REGISTER</h1>
          </Link>
          <Link to="/login">
            <h1>LOGIN</h1>
          </Link>
        </>
      )}
    </nav>
  );
}

export default Navigation;
