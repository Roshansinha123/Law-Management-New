import React, { useState } from 'react';
import { Star } from 'lucide-react';

const FeedbackForm = () => {
  const [rating, setRating] = useState(0);
  const [hover, setHover] = useState(0);
  const [feedback, setFeedback] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    const formData = {
      rating,
      feedback,
    };
    console.log('Feedback submitted:', formData);
    // Add API call here if needed
  };

  return (
  
      <div className="bg-white rounded-xl shadow-md w-full max-w-md p-6">
        <h2 className="text-xl font-semibold text-gray-800 text-center">
          How would you rate the overall user experience of our Law Firm System
        </h2>
        <p className="text-center text-gray-500 text-sm mt-1 mb-4">
          Do you find the System easy to use?
        </p>

        {/* Star Rating */}
        <div className="flex justify-center gap-5 mt-5 mb-5">
          {[1, 2, 3, 4, 5].map((star) => (
            <button
              key={star}
              type="button"
              onClick={() => setRating(star)}
              onMouseEnter={() => setHover(star)}
              onMouseLeave={() => setHover(0)}
              className="focus:outline-none"
            >
              <Star
                className={`w-8 h-8 transition-all ${
                  (hover || rating) >= star
                    ? 'fill-yellow-400 stroke-yellow-400'
                    : 'stroke-gray-400'
                }`}
              />
            </button>
          ))}
        </div>

        {/* Feedback Textarea */}
        <label htmlFor="feedback" className="block text-gray-700 text-sm mb-1">
          Can you tell us more?
        </label>
        <textarea
          id="feedback"
          value={feedback}
          onChange={(e) => setFeedback(e.target.value)}
          placeholder="Add feedback"
          className="w-full p-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-400 resize-none mb-4"
          rows="4"
        />

        {/* Buttons */}
        <div className="flex justify-end gap-2">
          <button
            onClick={() => {
              setRating(0);
              setFeedback('');
            }}
            className="px-4 py-2 rounded-md border-gray-100 bg-gray-100 text-gray-700 hover:bg-gray-200"
          >
            Cancel
          </button>
          <button
            onClick={handleSubmit}
            className="px-4 py-2 rounded-md bg-[#2B4B65] text-white hover:bg-[#32485a]"
          >
            Submit
          </button>
        </div>
      </div>
    
  );
};

export default FeedbackForm;
