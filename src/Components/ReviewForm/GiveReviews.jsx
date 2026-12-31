import React, { useState } from "react";
const GiveReviews = () => {
    const [name, SetName] = useState('');
    const [review, SetReview] = useState('');

    const onSubmit = (e) => {
        e.preventDefault();
        
    }
    
  return (
    <div className="give-reviews-container">
<h1>Give Your Review</h1>
    <form className="give-reviews-form">
        <div className="form-group">
            <label htmlFor='name'>Name:</label>
            <input type="text" name="name" id="name" value={name} onChange={(e) => SetName(e.target.value)} />
        </div>
        <div className="form-group">
            <label htmlFor="Review">Review:</label>
            <textarea name="review" id="review" value={review} onChange={(e) => SetReview(e.target.value)}></textarea>
        </div>
        <button type="submit">Submit</button>
    </form>
    </div>
  )
}

export default GiveReviews;