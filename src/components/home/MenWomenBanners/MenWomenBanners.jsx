import { Link } from 'react-router-dom';
import './MenWomenBanners.css';

const banners = [
  { id: 'men', title: 'Shop for Men', to: '/men', tone: 'linear-gradient(160deg, #b9b2a6, #4d473f)' },
  { id: 'women', title: 'Shop for Women', to: '/women', tone: 'linear-gradient(160deg, #dcc9b4, #7e6650)' },
];

function MenWomenBanners() {
  return (
    <section className="banners">
      {banners.map((b) => (
        <Link key={b.id} to={b.to} className="banners__tile" style={{ background: b.tone }}>
          <div className="banners__label">
            <h3 className="banners__title">{b.title}</h3>
            <span className="banners__link">Explore the collection →</span>
          </div>
        </Link>
      ))}
    </section>
  );
}

export default MenWomenBanners;
