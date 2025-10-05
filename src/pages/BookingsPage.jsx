import React, { useEffect, useState } from 'react'
import { loadBookings, saveBookings } from '../utils/storage'

export default function BookingsPage(){
  const [bookings, setBookings] = useState([])

  useEffect(() => {
    setBookings(loadBookings())
  }, [])

  function handleClear(){
    if (!confirm('Clear all demo bookings?')) return
    saveBookings([])
    setBookings([])
  }

  return (
    <div className="max-w-5xl mx-auto p-6">
      <h2 className="text-2xl font-bold mb-4">My Bookings</h2>
      {bookings.length === 0 ? (
        <div className="text-gray-600">No bookings saved. Book a tour to see demo data here.</div>
      ) : (
        <div className="space-y-4">
          {bookings.map(b => (
            <div key={b.id} className="border rounded p-3 flex justify-between items-center">
              <div>
                <div className="font-semibold">{b.title}</div>
                <div className="text-sm text-gray-600">{b.name} • {b.email}</div>
                <div className="text-sm text-gray-600">Qty: {b.qty} • Total: ${b.total}</div>
              </div>
              <div className="text-xs text-gray-500">{new Date(b.createdAt).toLocaleString()}</div>
            </div>
          ))}
          <div className="flex justify-end">
            <button onClick={handleClear} className="px-4 py-2 border rounded text-sm">Clear demo bookings</button>
          </div>
        </div>
      )}
    </div>
  )
}
