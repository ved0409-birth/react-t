import React from 'react'
import { Link } from 'react-router-dom'

export default function TourCard({ tour }){
  return (
    <div className="bg-white rounded-lg overflow-hidden shadow hover:shadow-lg transition">
      <img src={tour.image} alt={tour.title} className="w-full h-48 object-cover" />
      <div className="p-4">
        <h3 className="font-semibold text-lg">{tour.title}</h3>
        <p className="text-sm text-gray-600 mt-1">{tour.short}</p>
        <div className="mt-3 flex items-center justify-between">
          <div className="text-indigo-600 font-bold">${tour.price}</div>
          <Link to={`/tours/${tour.id}`} className="px-3 py-2 bg-indigo-600 text-white rounded">Details</Link>
        </div>
      </div>
    </div>
  )
}
