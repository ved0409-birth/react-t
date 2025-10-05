import React, { useEffect, useState } from 'react'
import { fetchTours } from '../utils/api'
import TourCard from '../components/TourCard'

export default function ToursPage(){
  const [tours, setTours] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetchTours().then(data => { setTours(data); setLoading(false) })
  }, [])

  if (loading) return <div className="p-6">Loading tours…</div>

  return (
    <div className="max-w-7xl mx-auto p-6">
      <h2 className="text-2xl font-bold mb-4">All Tours</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {tours.map(t => <TourCard key={t.id} tour={t} />)}
      </div>
    </div>
  )
}
