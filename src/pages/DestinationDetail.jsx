import React, { useEffect, useState } from 'react'
import { useParams } from 'react-router-dom'
import { fetchDestinations, fetchTours } from '../utils/api'
import TourCard from '../components/TourCard'

export default function DestinationDetail(){
  const { id } = useParams()
  const [dest, setDest] = useState(null)
  const [tours, setTours] = useState([])

  useEffect(() => {
    fetchDestinations().then(list => setDest(list.find(d => d.id === id)))
    fetchTours().then(list => setTours(list.filter(t => t.destination === id)))
  }, [id])

  if (!dest) return <div className="p-6">Destination not found</div>

  return (
    <div className="max-w-5xl mx-auto p-6">
      <h2 className="text-2xl font-bold">{dest.name}</h2>
      <img src={dest.image} alt={dest.name} className="w-full h-64 object-cover rounded mt-4" />
      <p className="text-gray-600 mt-4">A short description for {dest.name}. Replace with real content.</p>

      <h3 className="mt-6 font-semibold">Tours in {dest.name}</h3>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-3">
        {tours.length === 0 ? <div className="text-gray-600">No tours listed for this destination in demo data.</div> : tours.map(t => <TourCard key={t.id} tour={t} />)}
      </div>
    </div>
  )
}
