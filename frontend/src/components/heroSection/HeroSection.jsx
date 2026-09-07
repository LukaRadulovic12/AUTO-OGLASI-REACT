import "./HeroSection.css";
import HeroImageHomepage from "../../assets/images/rolls_royce_PNG18.png";
function HeroSection() {
  return (
    <div id="hero-section-homepage">
      <div id="hero-overlay-container"></div>
      <div id="hero-image-container">
        <img src={HeroImageHomepage} alt="" />
      </div>
    </div>
  );
}

export default HeroSection;
