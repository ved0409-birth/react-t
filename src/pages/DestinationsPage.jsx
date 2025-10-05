import React, { useEffect, useState } from 'react'
import { fetchDestinations } from '../utils/api'
import DestinationCard from '../components/DestinationCard'

export default function DestinationsPage(){
  const [destinations, setDestinations] = useState([])

  useEffect(() => {
    fetchDestinations().then(setDestinations)
  }, [])

  return (
    <div className="max-w-7xl mx-auto p-6">
      <h2 className="text-2xl font-bold mb-4">Popular Destinations</h2>
      <div id="destinations" className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {destinations.map(d => <DestinationCard key={d.id} d={d} />)}
      </div>
    </div>
  )
}
