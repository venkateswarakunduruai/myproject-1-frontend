import { useNavigate } from 'react-router-dom'

export default function Home() {
  const navigate = useNavigate()

  return (
    <div className="home">
      <div className="hero">
        <div className="hero-content">
          <h1>Save a Life.<br />Find a Kidney Donor.</h1>
          <p>Connect kidney donors with recipients quickly and securely. Search by blood group, location, and more.</p>
          <div className="hero-btns">
            <button className="btn-primary" onClick={() => navigate('/search')}>🔍 Search Donors</button>
            <button className="btn-outline" onClick={() => navigate('/admin')}>Admin Portal</button>
          </div>
        </div>
      </div>

      <div className="features">
        <div className="feature-card">
          <span>🩸</span>
          <h3>Blood Group Match</h3>
          <p>Search donors by compatible blood groups instantly.</p>
        </div>
        <div className="feature-card">
          <span>📍</span>
          <h3>Location Based</h3>
          <p>Find donors near your city for faster coordination.</p>
        </div>
        <div className="feature-card">
          <span>🔒</span>
          <h3>Verified Donors</h3>
          <p>All donors are added and verified by the admin.</p>
        </div>
        <div className="feature-card">
          <span>📞</span>
          <h3>Direct Contact</h3>
          <p>Get donor contact details to reach out directly.</p>
        </div>
      </div>
    </div>
  )
}
