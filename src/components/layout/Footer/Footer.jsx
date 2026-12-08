import { Link } from 'react-router-dom';
import './Footer.css';

const columns = [
  {
    title: 'Shop',
    links: [
      { label: 'Men', to: '/men' },
      { label: 'Women', to: '/women' },
      { label: 'Watches', to: '/watches' },
      { label: 'Shoes', to: '/shoes' },
      { label: 'Accessories', to: '/accessories' },
      { label: 'Perfumes', to: '/perfumes' },
    ],
  },
  {
    title: 'Customer Care',
    links: [
      { label: 'Contact Us', to: '/contact' },
      { label: 'Shipping & Delivery', to: '/shipping' },
      { label: 'Returns & Exchanges', to: '/returns' },
      { label: 'Size Guide', to: '/size-guide' },
      { label: 'FAQs', to: '/faq' },
    ],
  },
  {
    title: 'Company',
    links: [
      { label: 'About Us', to: '/about' },
      { label: 'Brands', to: '/brands' },
      { label: 'Careers', to: '/careers' },
      { label: 'Privacy Policy', to: '/privacy' },
      { label: 'Terms of Service', to: '/terms' },
    ],
  },
];

function Footer() {
  return (
    <footer className="footer">
      <div className="footer__main">
        <div className="footer__brand">
          <Link to="/" className="footer__logo">
            AURUM LANE
          </Link>
          <p className="footer__tagline">
            Quiet luxury, made for every day. Tailoring, timepieces and accessories.
          </p>
        </div>

        {columns.map((col) => (
          <div className="footer__column" key={col.title}>
            <h3 className="footer__heading">{col.title}</h3>
            <ul className="footer__list">
              {col.links.map((link) => (
                <li key={link.label}>
                  <Link to={link.to} className="footer__link">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      <div className="footer__bottom">
        <p>© 2026 Aurum Lane. BY GGIT Solution.</p>
      </div>
    </footer>
  );
}

export default Footer;
