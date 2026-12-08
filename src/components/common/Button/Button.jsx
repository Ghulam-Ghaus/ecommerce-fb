import { Link } from 'react-router-dom';
import './Button.css';

// variant: 'primary' (dark), 'light' (beige), 'outline'
function Button({ to, variant = 'primary', children, ...rest }) {
  const className = `btn btn--${variant}`;

  if (to) {
    return (
      <Link to={to} className={className} {...rest}>
        {children}
      </Link>
    );
  }

  return (
    <button className={className} {...rest}>
      {children}
    </button>
  );
}

export default Button;
