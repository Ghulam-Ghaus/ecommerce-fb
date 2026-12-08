import { Link } from 'react-router-dom';
import SectionHead from '../../common/SectionHead/SectionHead';
import { categories } from '../../../data/categories';
import './ShopByCategory.css';

function ShopByCategory() {
  return (
    <section className="shop-category">
      <SectionHead title="Shop by Category" />
      <div className="shop-category__row">
        {categories.map((cat) => (
          <Link
            key={cat.id}
            to={cat.to}
            className="shop-category__tile"
            style={{ background: cat.tone }}
          >
            <span className="shop-category__label">{cat.label} →</span>
          </Link>
        ))}
      </div>
    </section>
  );
}

export default ShopByCategory;
