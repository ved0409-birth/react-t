import React from 'react'
import { Link } from 'react-router-dom'

export default function Navbar(){
  return (
    <nav className="bg-white shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16 items-center">
          <Link to="/" className="flex items-center gap-3">
            <div className="w-10 h-10 bg-indigo-600 rounded-md flex items-center justify-center text-white font-bold">GL</div>
            <span className="font-semibold text-lg">GrayLine‑tours</span>
          </Link>
          <div className="flex items-center gap-4">
            <Link to="/destinations" className="hover:text-indigo-600">Destinations</Link>
            <Link to="/tours" className="hover:text-indigo-600">Tours</Link>
            <Link to="/bookings" className="hover:text-indigo-600">My Bookings</Link>
          </div>
        </div>
      </div>
    </nav>
  )
}
