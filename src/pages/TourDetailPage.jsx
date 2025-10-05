import React, { useEffect, useState } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { fetchTourById } from '../utils/api'
import BookingModal from '../components/BookingModal'

export default function TourDetailPage(){
  const { id } = useParams()
  const navigate = useNavigate()
  const [tour, setTour] = useState(null)
  const [loading, setLoading] = useState(true)
  const [showBooking, setShowBooking] = useState(false)

  useEffect(() => {
    fetchTourById(id).then(t => { setTour(t); setLoading(false) })
  }, [id])

  if (loading) return <div className="p-6">Loading tour…</div>
  if (!tour) return <div className="p-6">Tour not found</div>

  return (
    <div className="max-w-5xl mx-auto p-6">
      <button onClick={() => navigate(-1)} className="text-sm text-gray-600 mb-4">← Back</button>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div>
          <img src={tour.image} alt={tour.title} className="w-full h-96 object-cover rounded" />
        </div>
        <div>
          <h2 className="text-2xl font-bold">{tour.title}</h2>
          <p className="mt-2 text-gray-700">{tour.short}</p>
          <ul className="mt-4 space-y-2 text-gray-600">
            <li><strong>Duration:</strong> {tour.length}</li>
            <li><strong>Price:</strong> ${tour.price}</li>
            <li><strong>Departure:</strong> 09:00 AM (local)</li>
          </ul>

          <div className="mt-6">
            <button onClick={() => setShowBooking(true)} className="px-4 py-3 bg-indigo-600 text-white rounded">Book Now</button>
          </div>
        </div>
      </div>

      {showBooking && <BookingModal tour={tour} onClose={() => setShowBooking(false)} />}
    </div>
  )
}
