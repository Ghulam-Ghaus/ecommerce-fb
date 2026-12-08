import Button from '../../common/Button/Button';
import './Hero.css';

function Hero() {
  return (
    <section className="hero">
      <div className="hero__copy">
        <p className="hero__eyebrow">WINTER 2026 COLLECTION</p>
        <h1 className="hero__title">Quiet luxury, made for every day.</h1>
        <p className="hero__text">
          Tailoring, timepieces and accessories, designed to last beyond the season.
        </p>
        <div className="hero__ctas">
          <Button to="/women" variant="light">
            Shop Women
          </Button>
          <Button to="/men" variant="outline">
            Shop Men
          </Button>
        </div>
      </div>
    </section>
  );
}

export default Hero;
