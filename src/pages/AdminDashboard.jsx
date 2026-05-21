import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useDonors } from '../context/DonorContext'

const empty = { name: '', age: '', bloodGroup: '', location: '', contact: '', health: '', gender: '' }

export default function AdminDashboard() {
  const { donors, addDonor, deleteDonor, adminLoggedIn } = useDonors()
  const [form, setForm] = useState(empty)
  const [success, setSuccess] = useState(false)
  const [confirmId, setConfirmId] = useState(null)
  const navigate = useNavigate()

  const handleDelete = (id) => setConfirmId(id)

  const confirmDelete = () => {
    deleteDonor(confirmId)
    setConfirmId(null)
  }

  if (!adminLoggedIn) {
    return (
      <div className="auth-page">
        <div className="auth-card">
          <h2>⛔ Access Denied</h2>
          <p>Please login as admin to access this page.</p>
          <button className="btn-primary" onClick={() => navigate('/admin')}>Go to Login</button>
        </div>
      </div>
    )
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    addDonor({ ...form, age: Number(form.age) })
    setForm(empty)
    setSuccess(true)
    setTimeout(() => setSuccess(false), 3000)
  }

  return (
    <div className="dashboard">
      <h2>Admin Dashboard</h2>

      <div className="dashboard-grid">
        <div className="add-donor-card">
          <h3>➕ Add New Donor</h3>
          {success && <div className="success-msg">✅ Donor added successfully!</div>}
          <form onSubmit={handleSubmit}>
            {[
              { label: 'Full Name', key: 'name', type: 'text', placeholder: 'Donor full name' },
              { label: 'Age', key: 'age', type: 'number', placeholder: 'Age' },
              { label: 'Contact Number', key: 'contact', type: 'tel', placeholder: '10-digit mobile number' },
              { label: 'Location / City', key: 'location', type: 'text', placeholder: 'City name' },
            ].map(f => (
              <div className="form-group" key={f.key}>
                <label>{f.label}</label>
                <input
                  type={f.type}
                  placeholder={f.placeholder}
                  value={form[f.key]}
                  onChange={e => setForm({ ...form, [f.key]: e.target.value })}
                  required
                />
              </div>
            ))}

            <div className="form-group">
              <label>Blood Group</label>
              <select value={form.bloodGroup} onChange={e => setForm({ ...form, bloodGroup: e.target.value })} required>
                <option value="">Select Blood Group</option>
                {['A+', 'A-', 'B+', 'B-', 'O+', 'O-', 'AB+', 'AB-'].map(bg => (
                  <option key={bg} value={bg}>{bg}</option>
                ))}
              </select>
            </div>

            <div className="form-group">
              <label>Gender</label>
              <select value={form.gender} onChange={e => setForm({ ...form, gender: e.target.value })} required>
                <option value="">Select Gender</option>
                <option value="Male">Male</option>
                <option value="Female">Female</option>
                <option value="Other">Other</option>
              </select>
            </div>

            <div className="form-group">
              <label>Health Status</label>
              <select value={form.health} onChange={e => setForm({ ...form, health: e.target.value })} required>
                <option value="">Select Health Status</option>
                <option value="Excellent">Excellent</option>
                <option value="Good">Good</option>
                <option value="Fair">Fair</option>
              </select>
            </div>

            <button type="submit" className="btn-primary full-width">Add Donor</button>
          </form>
        </div>

        <div className="donor-list-card">
          <h3>📋 All Donors ({donors.length})</h3>
          <div className="donor-table-wrap">
            <table className="donor-table">
              <thead>
                <tr>
                  <th>Name</th>
                  <th>Age</th>
                  <th>Blood</th>
                  <th>Location</th>
                  <th>Health</th>
                  <th>Action</th>
                </tr>
              </thead>
              <tbody>
                {donors.map(d => (
                  <tr key={d.id}>
                    <td>{d.name}</td>
                    <td>{d.age}</td>
                    <td><span className="blood-badge">{d.bloodGroup}</span></td>
                    <td>{d.location}</td>
                    <td><span className={`health-badge ${d.health.toLowerCase()}`}>{d.health}</span></td>
                    <td>
                      <button className="btn-delete" onClick={() => handleDelete(d.id)}>🗑 Delete</button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
      {confirmId && (
        <div className="modal-overlay">
          <div className="modal">
            <h3>⚠️ Confirm Delete</h3>
            <p>Are you sure you want to delete this donor? This action cannot be undone.</p>
            <div className="modal-actions">
              <button className="btn-outline" onClick={() => setConfirmId(null)}>Cancel</button>
              <button className="btn-delete-confirm" onClick={confirmDelete}>Yes, Delete</button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
