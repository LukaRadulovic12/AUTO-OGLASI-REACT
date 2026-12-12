import { Link } from "react-router-dom";
import "./NavigateAddOfferButton.css";

function NavigateAddOfferButton() {
  return (
    <Link to="/add-offer">
    <button id="navigate-add-offer-button">
      <h2>ADD OFFER</h2>
    </button>
    </Link>
  );
}

export default NavigateAddOfferButton;
