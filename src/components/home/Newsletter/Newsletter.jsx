import { useState } from 'react';
import './Newsletter.css';

function Newsletter() {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!email.trim()) return;
    // TODO: send the email to your backend / mailing service
    setSubscribed(true);
    setEmail('');
  };

  return (
    <section className="newsletter">
      <h2 className="newsletter__title">Join the list</h2>
      <p className="newsletter__text">New arrivals and private offers, straight to your inbox.</p>

      {subscribed ? (
        <p className="newsletter__done" role="status">
          Thank you, you're subscribed.
        </p>
      ) : (
        <form className="newsletter__form" onSubmit={handleSubmit}>
          <input
            type="email"
            className="newsletter__input"
            placeholder="Your email address"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            aria-label="Email address"
            required
          />
          <button type="submit" className="newsletter__button">
            Subscribe
          </button>
        </form>
      )}
    </section>
  );
}

export default Newsletter;
