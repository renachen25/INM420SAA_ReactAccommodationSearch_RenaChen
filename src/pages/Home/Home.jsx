import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import SearchBar from '../../components/SearchBar/SearchBar'
import ListingCard from '../../components/ListingCard/ListingCard'
import { mockAccommodations } from '../../data/accommodations'
import heroImage from '../../assets/images/Modern_Brown_Bedroom_original_618535.jpg'
import {
  VacationRentalIcon,
  HotelIcon,
  CabinIcon,
  BnBIcon,
  HostelIcon,
  ResortIcon,
  ApartmentIcon,
  CottageIcon
} from '../../components/Icons/AccommodationIcons'
import './Home.css'

const accommodationTypes = [
  { name: 'Vacation rentals', icon: <VacationRentalIcon /> },
  { name: 'Hotels', icon: <HotelIcon /> },
  { name: 'Cabins', icon: <CabinIcon /> },
  { name: 'B&B', icon: <BnBIcon /> },
  { name: 'Youth hostels', icon: <HostelIcon /> },
  { name: 'Resorts', icon: <ResortIcon /> },
  { name: 'Serviced apartments', icon: <ApartmentIcon /> },
  { name: 'Cottages', icon: <CottageIcon /> }
]

function Home() {
  const navigate = useNavigate()
  const [searchQuery, setSearchQuery] = useState(null)

  const handleSearch = (query) => {
    setSearchQuery(query)
    navigate('/search', { state: { searchQuery: query } })
  }

  // Get 6 random or latest accommodations for the offers section
  const latestOffers = mockAccommodations.slice(0, 6)

  return (
    <div className="home-page">
      <div className="home-hero" style={{ backgroundImage: `linear-gradient(135deg, rgba(0, 0, 0, 0.62) 0%, rgba(0, 0, 0, 0.42) 100%), url(${heroImage})` }}>
        <div className="hero-content">
          <h1>Find Your Perfect Accommodation</h1>
          <p>Discover amazing places to stay around the world</p>
        </div>
      </div>

      <div className="home-container">
        <SearchBar onSearch={handleSearch} />
      </div>

      <section className="latest-offers">
        <h2>Latest Offers</h2>
        <div className="offers-grid">
          {latestOffers.map(accommodation => (
            <ListingCard key={accommodation.id} accommodation={accommodation} />
          ))}
        </div>
      </section>

      <section className="accommodation-types-section">
        <h2><span className="search-by-text">Search by</span> <span className="highlight">All our accommodation type</span></h2>
        <div className="types-carousel">
          {accommodationTypes.map((type, index) => (
            <div key={index} className="type-item">
              <div className="type-icon-container">
                <span className="type-emoji">{type.icon}</span>
              </div>
              <p>{type.name}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  )
}

export default Home
