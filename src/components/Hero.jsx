import React from 'react'
import { Link } from 'react-router-dom'

export default function Hero(){
  return (
    <section className="relative bg-gradient-to-r from-indigo-600 to-indigo-500 text-white py-20">
      <div className="max-w-7xl mx-auto px-6 flex flex-col lg:flex-row items-center gap-10">
        <div className="flex-1">
          <h1 className="text-4xl md:text-5xl font-extrabold leading-tight">Discover the world with curated day tours</h1>
          <p className="mt-4 text-lg max-w-xl">Hand-picked experiences — city tours, skip-the-line access, cruises, and more.</p>
          <div className="mt-6 flex gap-3">
            <Link to="/tours" className="bg-white text-indigo-600 px-5 py-3 rounded-md font-semibold shadow">Browse Tours</Link>
            <a href="#destinations" className="border border-white px-4 py-3 rounded-md">Explore Destinations</a>
          </div>
        </div>
        <div className="flex-1">
          <img src="https://images.unsplash.com/photo-1526779259212-93e7a7a8c3d6?w=1200" alt="travel" className="w-full h-72 object-cover rounded shadow-lg" />
        </div>
      </div>
    </section>
  )
}
