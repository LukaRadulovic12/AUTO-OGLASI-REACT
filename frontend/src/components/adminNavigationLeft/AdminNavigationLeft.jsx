import "./AdminNavigationLeft.css";
import ProfileIcon from "../../assets/images/user.png";
import { useNavigate } from "react-router-dom";
import OfferIcon from "../../assets/images/email.png"

function AdminNavigationLeft() {
  const navigate = useNavigate();
  function handleClickProfile() {
    navigate("/admin-profile");
  }
  function handleClickOffer () {
    navigate("/admin-offers")
  }
  return (
    <div id="admin-navigation-container">
      <div id="admin-navigation">
        <div id="profile-icon-container">
          <img src={ProfileIcon} onClick={handleClickProfile} alt="" />
        </div>
        <div id="offer-icon-container">
          <img src={OfferIcon} onClick={handleClickOffer} alt="" />
        </div>
      </div>
    </div>
  );
}

export default AdminNavigationLeft;
