import { useMemo, useState } from 'react'
import './App.css'
import Header from './components/Header'
import Hero from './components/Hero'
import Stats from './components/Stats'
import HospitalResults from './components/HospitalResults'
import DonorSection from './components/DonorSection'
import DonorModal from './components/DonorModal'
import { bloodTypes, hospitals, initialDonors } from './data'

function App() {
  const [bloodType, setBloodType] = useState('')
  const [location, setLocation] = useState('')
  const [searched, setSearched] = useState(false)
  const [formOpen, setFormOpen] = useState(false)
  const [success, setSuccess] = useState('')
  const [donors, setDonors] = useState(() => {
    try { return JSON.parse(localStorage.getItem('bloodbond-donors')) || initialDonors }
    catch { return initialDonors }
  })

  const results = useMemo(() => hospitals.filter((hospital) => {
    const matchesBlood = !bloodType || (hospital.availability[bloodType] || 0) > 0
    const matchesLocation = !location || hospital.city.toLowerCase().includes(location.toLowerCase()) || hospital.address.toLowerCase().includes(location.toLowerCase())
    return matchesBlood && matchesLocation
  }), [bloodType, location])

  function handleSearch(event) {
    event.preventDefault()
    setSearched(true)
  }

  function handleRegister(event) {
    event.preventDefault()
    const form = new FormData(event.currentTarget)
    const donor = { id: Date.now(), name: form.get('name'), type: form.get('type'), hospital: form.get('hospital'), available: 'Available today' }
    const next = [donor, ...donors]
    setDonors(next)
    localStorage.setItem('bloodbond-donors', JSON.stringify(next))
    event.currentTarget.reset()
    setSuccess('You are registered! Thank you for becoming a donor.')
  }

  return (
    <div className="app">
      <Header onOpenDonorForm={() => setFormOpen(true)} />

      <main>
        <Hero
          bloodType={bloodType}
          location={location}
          bloodTypes={bloodTypes}
          onBloodTypeChange={setBloodType}
          onLocationChange={setLocation}
          onSearch={handleSearch}
          onOpenDonorForm={() => setFormOpen(true)}
        />
        <Stats />
        {searched && (
          <HospitalResults bloodType={bloodType} bloodTypes={bloodTypes} hospitals={results} />
        )}
        <DonorSection donors={donors} onOpenDonorForm={() => setFormOpen(true)} />
      </main>

      {formOpen && (
        <DonorModal
          bloodTypes={bloodTypes}
          hospitals={hospitals}
          success={success}
          onClose={() => setFormOpen(false)}
          onSubmit={handleRegister}
        />
      )}
    </div>
  )
}

export default App
