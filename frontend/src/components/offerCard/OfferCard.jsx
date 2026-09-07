import "./OfferCard.css";

function OfferCard({ offer }) {
  if (!offer) {
    return null;
  }

  return (
    <div id="offer-cards-container">
      <div id="offer-card-container">
        <div id="offer-card-image-container">
          <img src={offer?.imageURL} alt={offer?.model} />
        </div>
        <div id="offer-card-text-container">
          <h1>
            {offer?.brand} {offer?.model}
          </h1>
          <h2>Kilometraža: {offer?.kilometrage} km</h2>
        </div>
      </div>
    </div>
  );
}

export default OfferCard;
