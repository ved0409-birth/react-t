import React from 'react'

export default function Footer(){
  return (
    <footer className="bg-gray-50 border-t mt-12">
      <div className="max-w-7xl mx-auto p-6 text-sm text-gray-600">© {new Date().getFullYear()} GrayLine‑tours.</div>
    </footer>
  )
}