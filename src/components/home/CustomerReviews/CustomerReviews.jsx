import SectionHead from '../../common/SectionHead/SectionHead';
import { reviews } from '../../../data/reviews';
import './CustomerReviews.css';

function CustomerReviews() {
  return (
    <section className="reviews">
      <SectionHead title="Customer Reviews" />
      <div className="reviews__row">
        {reviews.map((review) => (
          <figure key={review.id} className="reviews__card">
            <div className="reviews__stars" aria-label={`${review.rating} out of 5 stars`}>
              {'★'.repeat(review.rating)}
            </div>
            <blockquote className="reviews__text">{review.text}</blockquote>
            <figcaption className="reviews__author">Sample review · {review.author}</figcaption>
          </figure>
        ))}
      </div>
    </section>
  );
}

export default CustomerReviews;
