import React from 'react'
import { Link } from 'react-router-dom'

export default function DestinationCard({ d }){
  return (
    <Link to={`/destinations/${d.id}`} className="rounded-lg overflow-hidden shadow hover:shadow-lg transition">
      <img src={d.image} alt={d.name} className="w-full h-44 object-cover" />
      <div className="p-4 bg-white">
        <h3 className="font-semibold">{d.name}</h3>
      </div>
    </Link>
  )
}
