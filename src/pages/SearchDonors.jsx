import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { searchDonors } from '../api'

export default function SearchDonors() {
  const navigate = useNavigate()
  const [filters, setFilters] = useState({ bloodGroup: '', location: '', gender: '', health: '' })
  const [results, setResults] = useState([])
  const [loading, setLoading] = useState(false)

  useEffect(() => {
    fetchDonors()
  }, [])

  const fetchDonors = async (f = filters) => {
    setLoading(true)
    const data = await searchDonors(f)
    setResults(Array.isArray(data) ? data : [])
    setLoading(false)
  }

  const handleFilter = (updated) => {
    setFilters(updated)
    fetchDonors(updated)
  }

  const clearFilters = () => {
    const reset = { bloodGroup: '', location: '', gender: '', health: '' }
    setFilters(reset)
    fetchDonors(reset)
  }

  return (
    <div className="search-page">
      <div className="search-header">
        <h2>🔍 Find a Kidney Donor</h2>
        <p>Use filters below to find a matching donor</p>
      </div>

      <div className="filters">
        <select value={filters.bloodGroup} onChange={e => handleFilter({ ...filters, bloodGroup: e.target.value })}>
          <option value="">All Blood Groups</option>
          {['A+', 'A-', 'B+', 'B-', 'O+', 'O-', 'AB+', 'AB-'].map(bg => (
            <option key={bg} value={bg}>{bg}</option>
          ))}
        </select>

        <input
          type="text"
          placeholder="Search by city..."
          value={filters.location}
          onChange={e => handleFilter({ ...filters, location: e.target.value })}
        />

        <select value={filters.gender} onChange={e => handleFilter({ ...filters, gender: e.target.value })}>
          <option value="">All Genders</option>
          <option value="Male">Male</option>
          <option value="Female">Female</option>
          <option value="Other">Other</option>
        </select>

        <select value={filters.health} onChange={e => handleFilter({ ...filters, health: e.target.value })}>
          <option value="">All Health Status</option>
          <option value="Excellent">Excellent</option>
          <option value="Good">Good</option>
          <option value="Fair">Fair</option>
        </select>

        <button className="btn-outline" onClick={clearFilters}>Clear Filters</button>
      </div>

      {loading ? (
        <div className="no-results"><span>⏳</span><p>Loading donors...</p></div>
      ) : (
        <>
          <p className="result-count">{results.length} donor(s) found</p>
          {results.length === 0 ? (
            <div className="no-results">
              <span>😔</span>
              <p>No donors found matching your criteria.</p>
            </div>
          ) : (
            <div className="donor-cards">
              {results.map(donor => (
                <div className="donor-card" key={donor.id}>
                  <div className="donor-card-top">
                    <div className="donor-avatar">{donor.name.charAt(0)}</div>
                    <div>
                      <h3>{donor.name}</h3>
                      <p>{donor.gender} · {donor.age} yrs</p>
                    </div>
                    <span className="blood-badge large">{donor.bloodGroup}</span>
                  </div>
                  <div className="donor-card-info">
                    <span>📍 {donor.location}</span>
                    <span className={`health-badge ${donor.health.toLowerCase()}`}>{donor.health}</span>
                  </div>
                  <button className="btn-primary full-width" onClick={() => navigate(`/donor/${donor.id}`)}>
                    View Details
                  </button>
                </div>
              ))}
            </div>
          )}
        </>
      )}
    </div>
  )
}
