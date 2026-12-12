import { useEffect, useState } from "react";
import "./AdminOffers.css";
import { GETHelperFunction } from "../../util/helperFunctions/GETHelperFunction.js";

function AdminOffers() {
  const [offers, setOffers] = useState([]);
  useEffect(() => {
    GETHelperFunction("http://localhost:3000/api/offers").then((data) =>
      setOffers(data || []),
    );
  }, []);
  return (
    <div id="admin-offers-page">
      <h1>ALL OFFERS</h1>
      <div id="fetch-offers">
        {offers.map((offer) => {
          return (
            <div className="offer-container" key={offer.id}>
              <img src={offer.imageURL} alt="" />
              <div className="offer-content-container">
                <h1>{offer.brand}</h1>
                <h1>{offer.model}</h1>
                <h1>{offer.price}</h1>
                <h1>{offer.vehicle}</h1>
                <h1>{offer.createdAtTime}</h1>
                <h1>{offer.description}</h1>
                <h1>{offer.drivetrain}</h1>
                <h1>{offer.kilometrage}</h1>
                <h1>{offer.location}</h1>
                <h1>{offer.postedByUsername}</h1>
              </div>
              <input
                type="checkbox"
                name="promo"
                id="promo"
                value={offer.promo}
                checked={offer.promo === 1}
              />
              <button>APPLY</button>
            </div>
          );
        })}
      </div>
    </div>
  );
}

export default AdminOffers;
