import { Link } from 'react-router-dom';
import '../assets/styles.css';

const HijabCard = ({ hijab }) => {
  return (
    <div className="hijab-card">
      <img src={hijab.imageUrl} alt={hijab.name} />
      {/* <img src="./assets/img.jpg" alt="" /> */}
      <div className="card-body">
        <h3>{hijab.name}</h3>
        <p>{hijab.description.substring(0, 100)}...</p>
        <Link to={`/hijabs/${hijab._id}`} className="btn">
          View Details
        </Link>
      </div>
    </div>
  );
};

export default HijabCard;