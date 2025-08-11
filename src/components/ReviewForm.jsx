import { useState, useContext } from 'react';
import axios from 'axios';
import StarRatings from 'react-star-ratings';
import AuthContext from '../context/AuthContext';
import '../assets/styles.css';

const ReviewForm = ({ hijabId, onReviewAdded }) => {
  const [rating, setRating] = useState(0);
  const [comment, setComment] = useState('');
  const { user } = useContext(AuthContext);
  const [error, setError] = useState('');

  const submitReview = async (e) => {
    e.preventDefault();
    try {
      if (!rating) {
        setError('Please select a rating');
        return;
      }
      
      const res = await axios.post(`/api/reviews/${hijabId}`, { rating, comment });
      onReviewAdded(res.data);
      setRating(0);
      setComment('');
      setError('');
    } catch (err) {
      setError(err.response?.data?.msg || 'Error submitting review');
    }
  };

  if (!user) return <p>Please login to add a review</p>;

  return (
    <div className="form-container">
      <h3>Add Your Review</h3>
      {error && <p className="error-message">{error}</p>}
      <form onSubmit={submitReview}>
        <div className="form-group">
          <label>Rating</label>
          <StarRatings
            rating={rating}
            starRatedColor="gold"
            changeRating={setRating}
            numberOfStars={5}
            name='rating'
          />
        </div>
        <div className="form-group">
          <label>Comment</label>
          <textarea
            value={comment}
            onChange={(e) => setComment(e.target.value)}
            placeholder="Write your review..."
            required
          />
        </div>
        <button type="submit" className="btn">Submit Review</button>
      </form>
    </div>
  );
};

export default ReviewForm;