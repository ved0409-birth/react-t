import React, { useState } from 'react'
import { loadBookings, saveBookings } from '../utils/storage'

export default function BookingModal({ tour, onClose }){
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [qty, setQty] = useState(1)
  const [saving, setSaving] = useState(false)

  function handleSubmit(e){
    e.preventDefault()
    setSaving(true)
    const bookings = loadBookings()
    const newBooking = {
      id: `BKG-${Date.now()}`,
      tourId: tour.id,
      title: tour.title,
      name,
      email,
      qty,
      priceEach: tour.price,
      total: tour.price * qty,
      createdAt: new Date().toISOString()
    }
    bookings.push(newBooking)
    saveBookings(bookings)
    setTimeout(() => {
      setSaving(false)
      alert('Booking saved to local storage (demo).')
      onClose()
    }, 300)
  }

  return (
    <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50">
      <div className="bg-white rounded-lg w-11/12 md:w-2/3 lg:w-1/2 p-6">
        <div className="flex justify-between items-center">
          <h3 className="text-lg font-semibold">Book: {tour.title}</h3>
          <button onClick={onClose} className="text-gray-500">✕</button>
        </div>
        <form onSubmit={handleSubmit} className="mt-4 grid grid-cols-1 gap-3">
          <input required value={name} onChange={e => setName(e.target.value)} placeholder="Full name" className="border px-3 py-2 rounded" />
          <input required value={email} onChange={e => setEmail(e.target.value)} type="email" placeholder="Email" className="border px-3 py-2 rounded" />
          <div className="flex items-center gap-3">
            <label className="text-sm">Quantity</label>
            <input min={1} value={qty} onChange={e => setQty(Number(e.target.value))} type="number" className="border px-3 py-2 rounded w-24" />
            <div className="ml-auto text-sm text-gray-600">Total: ${tour.price * qty}</div>
          </div>
          <div className="flex justify-end gap-3 mt-3">
            <button type="button" onClick={onClose} className="px-4 py-2 border rounded">Cancel</button>
            <button type="submit" className="px-4 py-2 bg-indigo-600 text-white rounded">{saving ? 'Saving...' : 'Confirm Booking'}</button>
          </div>
        </form>
      </div>
    </div>
  )
}
