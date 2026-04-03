import { useState } from 'react'
import './SearchBar.css'

function SearchBar({ onSearch }) {
  const [destination, setDestination] = useState('')
  const [checkIn, setCheckIn] = useState('')
  const [checkOut, setCheckOut] = useState('')
  const [guests, setGuests] = useState(1)

  const handleCheckInChange = (e) => {
    const value = e.target.value
    setCheckIn(value)
    if (value && checkOut && checkOut < value) {
      setCheckOut(value)
    }
  }

  const handleCheckOutChange = (e) => {
    const value = e.target.value
    if (checkIn && value && value < checkIn) {
      setCheckOut(checkIn)
      return
    }
    setCheckOut(value)
  }

  const handleSearch = (e) => {
    e.preventDefault()
    if (checkIn && checkOut && checkOut < checkIn) {
      return
    }
    onSearch({ destination, checkIn, checkOut, guests })
  }

  return (
    <form className="search-bar" onSubmit={handleSearch}>
      <div className="search-field">
        <label>Destination</label>
        <input
          type="text"
          placeholder="Where are you going?"
          value={destination}
          onChange={(e) => setDestination(e.target.value)}
        />
      </div>

      <div className="search-field">
        <label>Check In</label>
        <input
          type="date"
          value={checkIn}
          onChange={handleCheckInChange}
        />
      </div>

      <div className="search-field">
        <label>Check Out</label>
        <input
          type="date"
          value={checkOut}
          min={checkIn || undefined}
          onChange={handleCheckOutChange}
        />
      </div>

      <div className="search-field">
        <label>Guests</label>
        <select value={guests} onChange={(e) => setGuests(e.target.value)}>
          {[1, 2, 3, 4, 5, 6, 7, 8].map((num) => (
            <option key={num} value={num}>{num}</option>
          ))}
        </select>
      </div>

      <button type="submit" className="search-button">Search</button>
    </form>
  )
}

export default SearchBar
