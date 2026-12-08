import { Link, NavLink } from 'react-router-dom';
import './Header.css';

const navItems = [
  { label: 'Home', to: '/' },
  { label: 'Men', to: '/men', dropdown: true },
  { label: 'Women', to: '/women', dropdown: true },
  { label: 'Clothing', to: '/clothing', dropdown: true },
  { label: 'Watches', to: '/watches' },
  { label: 'Shoes', to: '/shoes' },
  { label: 'Accessories', to: '/accessories' },
  { label: 'Perfumes', to: '/perfumes' },
  { label: 'Brands', to: '/brands', dropdown: true },
];

function Header() {
  return (
    <header className="header">
      <div className="header__announcement">
        Complimentary shipping on orders over $150 &nbsp;·&nbsp; 30-day returns
      </div>

      <div className="header__top">
        <Link to="/" className="header__logo">
          AURUM LANE
        </Link>

        <form className="header__search" role="search" onSubmit={(e) => e.preventDefault()}>
          <span className="header__search-icon" aria-hidden="true">⌕</span>
          <input
            type="search"
            className="header__search-input"
            placeholder="Search suits, watches, handbags, brands…"
            aria-label="Search"
          />
        </form>

        <div className="header__actions">
          <Link to="/account">Sign In / Register</Link>
          <Link to="/wishlist">♡ Wishlist</Link>
          <Link to="/cart">Cart (2)</Link>
        </div>
      </div>

      <nav className="header__nav" aria-label="Main">
        <ul className="header__nav-list">
          {navItems.map((item) => (
            <li key={item.label}>
              <NavLink
                to={item.to}
                end={item.to === '/'}
                className={({ isActive }) =>
                  `header__nav-link${isActive ? ' header__nav-link--active' : ''}`
                }
              >
                {item.label}
                {item.dropdown && <span className="header__caret"> ▾</span>}
              </NavLink>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  );
}

export default Header;
