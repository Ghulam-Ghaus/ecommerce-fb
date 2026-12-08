import { Link } from 'react-router-dom';
import './SectionHead.css';

function SectionHead({ title, linkLabel, to }) {
  return (
    <div className="section-head">
      <h2 className="section-head__title">{title}</h2>
      {linkLabel && to && (
        <Link to={to} className="section-head__link">
          {linkLabel}
        </Link>
      )}
    </div>
  );
}

export default SectionHead;
