import { useState } from 'react';
import './ProductCard.css';

function ProductCard({ product }) {
  const [wished, setWished] = useState(false);

  return (
    <article className="product-card">
      <div className="product-card__image" style={{ background: product.tone }}>
        {product.tag && <span className="product-card__tag">{product.tag}</span>}
        <button
          type="button"
          className={`product-card__wish${wished ? ' product-card__wish--on' : ''}`}
          aria-label={wished ? 'Remove from wishlist' : 'Add to wishlist'}
          aria-pressed={wished}
          onClick={() => setWished((w) => !w)}
        >
          {wished ? '♥' : '♡'}
        </button>
      </div>

      <div className="product-card__info">
        <p className="product-card__brand">{product.brand}</p>
        <h3 className="product-card__name">{product.name}</h3>
        <p className="product-card__price">${product.price}</p>
        <button type="button" className="product-card__add">
          Add to Cart
        </button>
      </div>
    </article>
  );
}

export default ProductCard;
