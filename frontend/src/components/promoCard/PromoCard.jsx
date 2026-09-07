import "./PromoCard.css"

function PromoCard ({offer}) {
    return <div className="promo-card">
        <h2>{offer.brand}</h2>
    </div>

}

export default PromoCard