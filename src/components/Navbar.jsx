import { Link, useNavigate } from 'react-router-dom'
import { useDonors } from '../context/DonorContext'

export default function Navbar() {
  const { adminLoggedIn, setAdminLoggedIn } = useDonors()
  const navigate = useNavigate()

  const handleLogout = () => {
    setAdminLoggedIn(false)
    navigate('/')
  }

  return (
    <nav className="navbar">
      <Link to="/" className="nav-brand">🫁 KidneyConnect</Link>
      <div className="nav-links">
        <Link to="/">Home</Link>
        <Link to="/search">Find Donor</Link>
        {adminLoggedIn ? (
          <>
            <Link to="/admin/dashboard">Dashboard</Link>
            <button className="nav-logout" onClick={handleLogout}>Logout</button>
          </>
        ) : (
          <Link to="/admin">Admin</Link>
        )}
      </div>
    </nav>
  )
}
