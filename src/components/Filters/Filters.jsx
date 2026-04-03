import { useState } from 'react'
import './Filters.css'
import { ACCOMMODATION_TYPES, PRICE_RANGES } from '../../data/accommodations'
import { StarIcon } from '../Icons/AccommodationIcons'

function Filters({ onFilterChange }) {
  const [selectedType, setSelectedType] = useState('All')
  const [priceRange, setPriceRange] = useState([0, 500])
  const [rating, setRating] = useState(0)

  const handleTypeChange = (type) => {
    setSelectedType(type)
    onFilterChange({ type, priceRange, rating })
  }

  const handlePriceChange = (e) => {
    const newPrice = parseInt(e.target.value)
    setPriceRange([0, newPrice])
    onFilterChange({ type: selectedType, priceRange: [0, newPrice], rating })
  }

  const handleRatingChange = (e) => {
    const newRating = parseFloat(e.target.value)
    setRating(newRating)
    onFilterChange({ type: selectedType, priceRange, rating: newRating })
  }

  return (
    <aside className="filters">
      <h2>Filters</h2>

      <div className="filter-group">
        <h3>Type</h3>
        {ACCOMMODATION_TYPES.map((type) => (
          <label key={type} className="checkbox-label">
            <input
              type="radio"
              name="type"
              value={type}
              checked={selectedType === type}
              onChange={() => handleTypeChange(type)}
            />
            {type}
          </label>
        ))}
      </div>

      <div className="filter-group">
        <h3>Price Range</h3>
        <input
          type="range"
          min="0"
          max="1000"
          step="50"
          value={priceRange[1]}
          onChange={handlePriceChange}
          className="price-slider"
          style={{ '--slider-fill': `${(priceRange[1] / 1000) * 100}%` }}
        />
        <p className="price-display">Max: ${priceRange[1]}</p>
      </div>

      <div className="filter-group">
        <h3>Rating</h3>
        <input
          type="range"
          min="0"
          max="5"
          step="0.5"
          value={rating}
          onChange={handleRatingChange}
          className="rating-slider"
          style={{ '--slider-fill': `${(rating / 5) * 100}%` }}
        />
        <p className="rating-display">
          {rating > 0 ? (
            <>
              {rating}+ <StarIcon />
            </>
          ) : (
            'Any'
          )}
        </p>
      </div>
    </aside>
  )
}

export default Filters
