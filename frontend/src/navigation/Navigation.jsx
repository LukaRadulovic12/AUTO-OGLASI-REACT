import { Link } from "react-router-dom";
import "./Navigation.css";
import { useAuth } from "../contexts/authContext";
import LogOutButton from "../components/LogOutButton";

function Navigation() {
  const { user } = useAuth();
  return (
    <nav>
      {user ? (<>
        <Link to="/">
          <h1>DOBRODOSLI NA AUTO OGLASE REACT</h1>
        </Link>
        <LogOutButton />
        </>
      ) : (
        <>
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
