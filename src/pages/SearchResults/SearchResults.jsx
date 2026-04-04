import { useState, useMemo } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'
import SearchBar from '../../components/SearchBar/SearchBar'
import ListingCard from '../../components/ListingCard/ListingCard'
import Filters from '../../components/Filters/Filters'
import { mockAccommodations } from '../../data/accommodations'
import './SearchResults.css'

function SearchResults() {
  const location = useLocation()
  const navigate = useNavigate()
  const searchQuery = location.state?.searchQuery?.destination || ''
  
  const [filters, setFilters] = useState({
    type: 'All',
    priceRange: [0, 500],
    rating: 0
  })

  const filteredAccommodations = useMemo(() => {
    return mockAccommodations.filter((accommodation) => {
      const typeMatch = filters.type === 'All' || accommodation.type === filters.type
      const priceMatch = accommodation.price >= filters.priceRange[0] && accommodation.price <= filters.priceRange[1]
      const ratingMatch = accommodation.rating >= filters.rating
      
      // Filter by destination (search query)
      const destinationMatch = searchQuery === '' || accommodation.location.toLowerCase().includes(searchQuery.toLowerCase())

      return typeMatch && priceMatch && ratingMatch && destinationMatch
    })
  }, [filters, searchQuery])

  const handleSearch = (query) => {
    navigate('/search', { state: { searchQuery: query } })
  }

  const handleFilterChange = (newFilters) => {
    setFilters(newFilters)
  }

  return (
    <div className="search-results-page">
      <div className="search-results-container">
        <div className="search-bar-section">
          <SearchBar onSearch={handleSearch} />
        </div>

        <div className="results-layout">
          <aside className="filters-section">
            <Filters onFilterChange={handleFilterChange} />
          </aside>

          <main className="listings-section">
            <div className="results-header">
              <h2>
                {searchQuery ? (
                  `Results for "${searchQuery}"`
                ) : (
                  <span className="search-by-text">Available Accommodations</span>
                )}
              </h2>
              <p className="results-count">Found {filteredAccommodations.length} results</p>
            </div>

            {filteredAccommodations.length > 0 ? (
              <div className="listings-grid">
                {filteredAccommodations.map((accommodation) => (
                  <ListingCard
                    key={accommodation.id}
                    accommodation={accommodation}
                  />
                ))}
              </div>
            ) : (
              <div className="no-results">
                <p>No accommodations found matching your criteria.</p>
                <p>Try adjusting your filters.</p>
              </div>
            )}
          </main>
        </div>
      </div>
    </div>
  )
}

export default SearchResults
