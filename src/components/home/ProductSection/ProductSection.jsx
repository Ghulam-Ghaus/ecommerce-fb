import SectionHead from '../../common/SectionHead/SectionHead';
import ProductCard from '../../common/ProductCard/ProductCard';
import './ProductSection.css';

// Reused for Trending Products, New Arrivals and Best Sellers
function ProductSection({ title, linkLabel, to, products }) {
  return (
    <section className="product-section">
      <SectionHead title={title} linkLabel={linkLabel} to={to} />
      <div className="product-section__row">
        {products.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </section>
  );
}

export default ProductSection;
