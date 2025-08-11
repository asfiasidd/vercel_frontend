import { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import axios from 'axios';
import ReviewForm from '../components/ReviewForm';
import ReviewList from '../components/ReviewList';
import '../assets/styles.css';

const HijabDetail = () => {
  const { id } = useParams();
  const [hijab, setHijab] = useState(null);
  const [reviews, setReviews] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [hijabRes, reviewsRes] = await Promise.all([
          axios.get(`/api/hijabs/${id}`),
          axios.get(`/api/reviews/${id}`)
        ]);
        setHijab(hijabRes.data);
        setReviews(reviewsRes.data);
      } catch (err) {
        setError('Failed to load hijab details');
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, [id]);

  const handleReviewAdded = (newReview) => {
    setReviews([newReview, ...reviews]);
  };

  if (loading) return <div className="container">Loading...</div>;
  if (error) return <div className="container">{error}</div>;
  if (!hijab) return <div className="container">Hijab not found</div>;

  return (
    <div className="container">
      <div className="hijab-detail">
        <img src={hijab.imageUrl} alt={hijab.name} className="hijab-image" />
        <h2>{hijab.name}</h2>
        <p>{hijab.description}</p>
        
        <ReviewForm hijabId={id} onReviewAdded={handleReviewAdded} />
        <ReviewList reviews={reviews} />
      </div>
    </div>
  );
};

export default HijabDetail;