const BASE_URL = 'http://localhost:9090/api'

export const adminLogin = async (username, password) => {
  try {
    const res = await fetch(`${BASE_URL}/admin/login`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ username, password }),
    })
    return res.json()
  } catch {
    return { success: false, message: 'Cannot connect to server' }
  }
}

export const getAllDonors = async () => {
  try {
    const res = await fetch(`${BASE_URL}/donors/all`)
    return res.json()
  } catch {
    return []
  }
}

export const getDonorById = async (id) => {
  try {
    const res = await fetch(`${BASE_URL}/donors/${id}`)
    return res.json()
  } catch {
    return null
  }
}

export const addDonor = async (donor) => {
  try {
    const res = await fetch(`${BASE_URL}/donors/add`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(donor),
    })
    return res.json()
  } catch {
    return null
  }
}

export const deleteDonor = async (id) => {
  try {
    const res = await fetch(`${BASE_URL}/donors/delete/${id}`, { method: 'DELETE' })
    return res.text()
  } catch {
    return null
  }
}

export const searchDonors = async ({ bloodGroup, location, gender, health }) => {
  try {
    const params = new URLSearchParams()
    if (bloodGroup) params.append('bloodGroup', bloodGroup)
    if (location) params.append('location', location)
    if (gender) params.append('gender', gender)
    if (health) params.append('health', health)
    const res = await fetch(`${BASE_URL}/donors/search?${params.toString()}`)
    return res.json()
  } catch {
    return []
  }
}
