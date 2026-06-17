// components/ReviewCard.jsx
// Displays a single review with user name, rating stars, and comment

import React from 'react';
import '../assets/styles/reviewcard.css';

const ReviewCard = ({ review }) => {
  const renderStars = (rating) => '★'.repeat(rating) + '☆'.repeat(5 - rating);

  const formatDate = (dateStr) =>
    new Date(dateStr).toLocaleDateString('en-IN', {
      year: 'numeric', month: 'short', day: 'numeric'
    });

  return (
    <div className="review-card">
      <div className="review-card-header">
        <strong className="review-card-author">👤 {review.user?.name || 'Anonymous'}</strong>
        <small className="review-card-date">{formatDate(review.createdAt)}</small>
      </div>

      <p className="review-card-stars">
        {renderStars(review.rating)}
        <span className="review-card-rating-label">({review.rating}/5)</span>
      </p>

      <p className="review-card-comment">{review.comment}</p>
    </div>
  );
};

export default ReviewCard;
