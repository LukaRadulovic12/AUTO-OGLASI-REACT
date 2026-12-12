import { useState, useEffect } from "react";
import "./Homepage.css";
import Carousel from "../../components/carousel/Carousel.jsx";
import HeroSection from "../../components/heroSection/HeroSection.jsx";
import OfferCard from "../../components/offerCard/OfferCard.jsx";
import SearchBlock from "../../components/searchComponent/SearchBlock.jsx";
import { GETHelperFunction } from "../../util/helperFunctions/GETHelperFunction.js";

function Homepage() {
  const [offers, setOffers] = useState([]);
  async function getOffers(querySelectors) {
    const params = new URLSearchParams(querySelectors);

    const token = await cookieStore.get("sessionToken").value;

    console.log(await token);

    const result = await GETHelperFunction(
      "http://localhost:3000/api/offers",
      params,
      {},
    );

    // const result = await fetch(
    //   `http://localhost:3000/api/offers?${params.toString()}`,
    //   {
    //     method: "GET",
    //     headers: {
    //       "Content-Type": "application/json",
    //       Authorization: token.value,
    //     },
    //     credentials: "include",
    //   },
    // );

    console.log(result);
    setOffers(result || []);
  }
  useEffect(() => {
    async function fetchOffers() {
      await getOffers();
    }
    fetchOffers();
  }, []);
  return (
    <>
      <HeroSection />
      <SearchBlock />
      <Carousel />
      <div id="offers-container">
        {offers.map((offer) => (
          <OfferCard key={offer.id} offer={offer} />
        ))}
      </div>
      <OfferCard />
    </>
  );
}

export default Homepage;
