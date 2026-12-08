import Button from '../../common/Button/Button';
import './SpecialOffers.css';

const offers = [
  { id: 'watches', eyebrow: 'SEASON OFFER', title: 'Up to 40% off watches', to: '/watches', theme: 'dark' },
  { id: 'perfumes', eyebrow: 'LIMITED TIME', title: 'Buy 2 fragrances, save 20%', to: '/perfumes', theme: 'beige' },
];

function SpecialOffers() {
  return (
    <section className="offers">
      {offers.map((offer) => (
        <div key={offer.id} className={`offers__card offers__card--${offer.theme}`}>
          <p className="offers__eyebrow">{offer.eyebrow}</p>
          <h3 className="offers__title">{offer.title}</h3>
          <Button to={offer.to} variant={offer.theme === 'dark' ? 'light' : 'primary'}>
            Shop the offer
          </Button>
        </div>
      ))}
    </section>
  );
}

export default SpecialOffers;
