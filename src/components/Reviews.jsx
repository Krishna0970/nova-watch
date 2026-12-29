import React from 'react'
import './Reviews.css'
import reviews from '../data/reviews'

const Reviews = () => {
  return (
    <section className="reviews-section">
      <h1>What Our Customers Say</h1>

      <div className="reviews-container">
        {reviews.map((r) => (
          <div className="review-card" key={r.id}>
            <h3>{r.name}</h3>
            <p className="role">{r.role}</p>
            <p className="rating">
              {'⭐'.repeat(r.rating)}
            </p>
            <p className="comment">{r.comment}</p>
          </div>
        ))}
      </div>
    </section>
  )
}

export default Reviews