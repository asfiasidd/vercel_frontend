import StarRatings from 'react-star-ratings';
import '../assets/styles.css';

const ReviewList = ({ reviews }) => {
  return (
    <div className="reviews-container">
      <h3>Reviews ({reviews.length})</h3>
      {reviews.length === 0 ? (
        <p>No reviews yet. Be the first to review!</p>
      ) : (
        reviews.map(review => (
          <div key={review._id} className="review-item">
            <div className="review-header">
              <strong>{review.user.username}</strong>
              <StarRatings
                rating={review.rating}
                starRatedColor="gold"
                starDimension="20px"
                starSpacing="2px"
                numberOfStars={5}
              />
            </div>
            <p className="review-comment">{review.comment}</p>
            <small>{new Date(review.createdAt).toLocaleDateString()}</small>
          </div>
        ))
      )}
    </div>
  );
};

export default ReviewList;