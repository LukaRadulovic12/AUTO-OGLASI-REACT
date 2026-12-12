import { useNavigate } from "react-router-dom";
import Cookies from "js-cookie";
import { useAuth } from "../../contexts/authContext";
import "./LogOutButton.css";
import POSTHelperFunction from "../../util/helperFunctions/POSTHelperFunction.js";

function LogOutButton() {
  let navigate = useNavigate();
  const { logout } = useAuth();
  const handleLogOut = async () => {
    logout();
    const sessionToken = await Cookies.get("sessionToken");
    console.log(sessionToken);
    await Cookies.remove("sessionToken", { path: "/" });
    await POSTHelperFunction(
      "http://localhost:3000/api/auth/logout",
      {},
      { authorization: sessionToken },
    );
    navigate("/login");
  };

  return <button onClick={handleLogOut}>LOG OUT</button>;
}

export default LogOutButton;
