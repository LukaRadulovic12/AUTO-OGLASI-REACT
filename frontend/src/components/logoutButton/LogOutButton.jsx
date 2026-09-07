import { useNavigate } from "react-router-dom";
import Cookies from "js-cookie";
import { useAuth } from "../../contexts/authContext";
import "./LogOutButton.css";

function LogOutButton() {
  let navigate = useNavigate();
  const { logout } = useAuth();
  const handleLogOut = async () => {
    logout();
    const sessionToken = await Cookies.get("sessionToken");
    console.log(sessionToken);
    await Cookies.remove("sessionToken", { path: "/" });
    navigate("/login");
  };

  return <button onClick={handleLogOut}>LOG OUT</button>;
}

export default LogOutButton;
