import { useEffect, useRef, useState } from "react";
import PromoCard from "../promoCard/PromoCard";
import "./Carousel.css";
import { GETHelperFunction } from "../../util/helperFunctions/GETHelperFunction.js";

function Carousel() {
  const [offers, setOffers] = useState([]);
  const carouselRef = useRef(null);

  useEffect(() => {
    GETHelperFunction("http://localhost:3000/api/offers")
      .then((data) => setOffers(data || []))
      .catch((err) => console.error("Greška:", err));
  }, []);

  useEffect(() => {
    if (offers.length === 0 || !carouselRef.current) return;

    const carousel = carouselRef.current;

    const handleScroll = () => {
      const rect = carousel.getBoundingClientRect();

      // Sredina ekrana
      const screenMiddle = window.innerHeight / 2;

      // Dok gornja ivica carousela nije stigla do sredine ekrana
      if (rect.top > screenMiddle) {
        carousel.style.transform = "translateX(0)";
        return;
      }

      // Koliko je gornja ivica prešla sredinu ekrana
      const scrolled = screenMiddle - rect.top;

      // Širina jedne kopije
      const halfWidth = carousel.scrollWidth / 2;

      // Horizontalno pomeranje
      const speed = 1.5;

      const translateX = (scrolled * speed) % halfWidth;

      carousel.style.transform = `translateX(-${translateX}px)`;
    };

    window.addEventListener("scroll", handleScroll);

    handleScroll();

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, [offers]);

  if (offers.length === 0) {
    return null;
  }

  return (
    <div className="carousel-wrapper">
      <div className="carousel" ref={carouselRef}>
        {[...offers, ...offers].map((offer, index) => (
          <PromoCard
            key={`${offer.id}-${index}`}
            offer={offer}
          />
        ))}
      </div>
    </div>
  );
}

export default Carousel;