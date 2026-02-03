import React from 'react'
import symbol from '../../assets/images/symbol.png'

const StarRating = ({ rating }) => {
  return (
    <div className="flex gap-0.5">
      {[1, 2, 3, 4, 5].map((star) => (
        <span
          key={star}
          className={`text-base ${star <= rating ? 'text-yellow-500' : 'text-gray-300'}`}
        >
          ★
        </span>
      ))}
    </div>
  )
}

const TestimonialCard = ({ testimonial }) => {
  return (
    <div className="bg-white rounded-xl p-6 shadow-md relative mb-4">
      <img
        src={symbol}
        alt="quote"
        className="absolute top-5 right-5 w-8 h-8 opacity-80"
      />

      <div className="flex items-center gap-3 mb-4">
        <img
          src={testimonial.image}
          alt={testimonial.name}
          className="w-12 h-12 rounded-full object-cover"
        />
        <div>
          <h4 className="m-0 text-base font-semibold text-gray-800">
            {testimonial.name}
          </h4>
          <p className="m-0 text-xs text-gray-500">
            {testimonial.role}
          </p>
        </div>
      </div>

      <p className="italic text-gray-600 text-sm leading-relaxed mb-4">
        {testimonial.text}
      </p>

      <StarRating rating={testimonial.rating} />
    </div>
  )
}

export default TestimonialCard
