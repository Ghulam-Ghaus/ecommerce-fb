import { Link } from 'react-router-dom';
import SectionHead from '../../common/SectionHead/SectionHead';
import { brands } from '../../../data/brands';
import './FeaturedBrands.css';

function FeaturedBrands() {
  return (
    <section className="brands">
      <SectionHead title="Featured Brands" linkLabel="View all" to="/brands" />
      <div className="brands__row">
        {brands.map((brand) => (
          <Link key={brand.id} to={`/brands/${brand.id}`} className="brands__item">
            {brand.name}
          </Link>
        ))}
      </div>
    </section>
  );
}

export default FeaturedBrands;
