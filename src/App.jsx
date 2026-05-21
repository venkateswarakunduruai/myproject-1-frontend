import { BrowserRouter, Routes, Route } from 'react-router-dom'
import { DonorProvider } from './context/DonorContext'
import Navbar from './components/Navbar'
import Home from './pages/Home'
import AdminLogin from './pages/AdminLogin'
import AdminDashboard from './pages/AdminDashboard'
import SearchDonors from './pages/SearchDonors'
import DonorDetail from './pages/DonorDetail'
import './App.css'

function App() {
  return (
    <DonorProvider>
      <BrowserRouter>
        <Navbar />
        <main className="main-content">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/admin" element={<AdminLogin />} />
            <Route path="/admin/dashboard" element={<AdminDashboard />} />
            <Route path="/search" element={<SearchDonors />} />
            <Route path="/donor/:id" element={<DonorDetail />} />
          </Routes>
        </main>
        <footer className="footer">
          <p>© 2025 KidneyConnect · Saving lives through organ donation</p>
        </footer>
      </BrowserRouter>
    </DonorProvider>
  )
}

export default App
