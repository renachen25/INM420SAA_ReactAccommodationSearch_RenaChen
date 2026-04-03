import { StarIcon } from '../Icons/AccommodationIcons'
import './DetailSection.css'

function DetailSection({ accommodation }) {
  const { name, type, price, rating, reviews, description, amenities, guests, location } = accommodation

  return (
    <div className="detail-section">
      <div className="detail-header">
        <h1>{name}</h1>
        <div className="detail-badge">
          <span className="badge-type">{type}</span>
          <span className="badge-rating">
            <StarIcon /> {rating} ({reviews} reviews)
          </span>
        </div>
      </div>

      <div className="detail-location">
        <p>📍 {location}</p>
        <p>👥 Accommodates {guests} guests</p>
      </div>

      <div className="detail-price">
        <p className="price">${price} <span>/night</span></p>
      </div>

      <div className="detail-description">
        <h2>About this place</h2>
        <p>{description}</p>
      </div>

      <div className="detail-amenities">
        <h2>Amenities</h2>
        <div className="amenities-grid">
          {amenities.map((amenity, index) => (
            <div key={index} className="amenity-item">
              <span className="amenity-icon">✓</span>
              <span>{amenity}</span>
            </div>
          ))}
        </div>
      </div>

      <div className="detail-booking">
        <button className="booking-button">Book Now</button>
      </div>
    </div>
  )
}

export default DetailSection
