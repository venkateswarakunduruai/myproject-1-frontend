import { useEffect, useState } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { getDonorById } from '../api'

export default function DonorDetail() {
  const { id } = useParams()
  const navigate = useNavigate()
  const [donor, setDonor] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    getDonorById(id)
      .then(data => setDonor(data?.id ? data : null))
      .finally(() => setLoading(false))
  }, [id])

  if (loading) return <div className="auth-page"><div className="auth-card"><h2>⏳ Loading...</h2></div></div>

  if (!donor) {
    return (
      <div className="auth-page">
        <div className="auth-card">
          <h2>❌ Donor Not Found</h2>
          <button className="btn-primary" onClick={() => navigate('/search')}>Back to Search</button>
        </div>
      </div>
    )
  }

  return (
    <div className="detail-page">
      <button className="btn-back" onClick={() => navigate('/search')}>← Back to Search</button>
      <div className="detail-card">
        <div className="detail-header">
          <div className="detail-avatar">{donor.name.charAt(0)}</div>
          <div>
            <h2>{donor.name}</h2>
            <p>{donor.gender} · {donor.age} years old</p>
            <span className="blood-badge large">{donor.bloodGroup}</span>
          </div>
        </div>

        <div className="detail-grid">
          <div className="detail-item">
            <label>📍 Location</label>
            <span>{donor.location}</span>
          </div>
          <div className="detail-item">
            <label>🩺 Health Status</label>
            <span className={`health-badge ${donor.health.toLowerCase()}`}>{donor.health}</span>
          </div>
          <div className="detail-item">
            <label>⚧ Gender</label>
            <span>{donor.gender}</span>
          </div>
          <div className="detail-item">
            <label>🎂 Age</label>
            <span>{donor.age} years</span>
          </div>
          <div className="detail-item">
            <label>🩸 Blood Group</label>
            <span>{donor.bloodGroup}</span>
          </div>
          <div className="detail-item">
            <label>✅ Availability</label>
            <span className="available-badge">{donor.available ? 'Available' : 'Unavailable'}</span>
          </div>
        </div>

        <div className="contact-section">
          <h3>📞 Contact Donor</h3>
          <p className="contact-number">{donor.contact}</p>
          <p className="contact-note">Please reach out respectfully and provide your medical details when contacting.</p>
          <a href={`tel:${donor.contact}`} className="btn-primary call-btn">📞 Call Now</a>
        </div>
      </div>
    </div>
  )
}
