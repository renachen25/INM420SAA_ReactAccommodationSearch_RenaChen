import { useParams } from 'react-router-dom'
import DetailSection from '../../components/DetailSection/DetailSection'
import { mockAccommodations } from '../../data/accommodations'
import './DetailPage.css'

function DetailPage() {
  const { id } = useParams()
  const accommodation = mockAccommodations.find((acc) => acc.id === parseInt(id))

  if (!accommodation) {
    return (
      <div className="detail-page">
        <div className="detail-container">
          <div className="not-found">
            <h2>Accommodation not found</h2>
            <p>The accommodation you're looking for doesn't exist.</p>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="detail-page">
      <div className="detail-container">
        <div className="detail-image-large">
          <img src={accommodation.image} alt={accommodation.name} />
        </div>
        <DetailSection accommodation={accommodation} />
      </div>
    </div>
  )
}

export default DetailPage
