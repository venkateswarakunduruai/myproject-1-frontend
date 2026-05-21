import { createContext, useContext, useState, useEffect } from 'react'
import { getAllDonors, addDonor as apiAddDonor, deleteDonor as apiDeleteDonor, adminLogin as apiAdminLogin } from '../api'

const DonorContext = createContext()

export function DonorProvider({ children }) {
  const [donors, setDonors] = useState([])
  const [adminLoggedIn, setAdminLoggedIn] = useState(false)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    getAllDonors()
      .then(data => setDonors(Array.isArray(data) ? data : []))
      .finally(() => setLoading(false))
  }, [])

  const addDonor = async (donor) => {
    const newDonor = await apiAddDonor(donor)
    setDonors(prev => [...prev, newDonor])
  }

  const deleteDonor = async (id) => {
    await apiDeleteDonor(id)
    setDonors(prev => prev.filter(d => d.id !== id))
  }

  const loginAdmin = async (username, password) => {
    const res = await apiAdminLogin(username, password)
    if (res.success) {
      setAdminLoggedIn(true)
      return true
    }
    return false
  }

  return (
    <DonorContext.Provider value={{ donors, addDonor, deleteDonor, adminLoggedIn, setAdminLoggedIn, loginAdmin, loading }}>
      {children}
    </DonorContext.Provider>
  )
}

export const useDonors = () => useContext(DonorContext)
