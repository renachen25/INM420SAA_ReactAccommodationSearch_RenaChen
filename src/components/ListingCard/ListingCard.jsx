import { Link } from 'react-router-dom'
import { StarIcon } from '../Icons/AccommodationIcons'
import './ListingCard.css'

const FALLBACK_CARD_IMAGE =
  'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=500&h=350&fit=crop'

function ListingCard({ accommodation }) {
  const { id, name, type, price, rating, reviews, image, location } = accommodation

  return (
    <Link to={`/detail/${id}`} className="listing-card">
      <div className="card-image-container">
        <div className="image-frame">
          <img
            src={image}
            alt={name}
            className="card-image"
            onError={(e) => {
              e.currentTarget.onerror = null
              e.currentTarget.src = FALLBACK_CARD_IMAGE
            }}
          />
          <div className="frame-overlay"></div>
        </div>
        <span className="card-type">{type}</span>
        <span className="card-rating">
          <StarIcon /> {rating} ({reviews} reviews)
        </span>
      </div>
      <div className="card-content">
        <h3 className="card-title">{name}</h3>
        <p className="card-location">📍 {location}</p>
        <div className="card-footer">
          <p className="card-price">${price} <span>/night</span></p>
        </div>
      </div>
    </Link>
  )
}

export default ListingCard
