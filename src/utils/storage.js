const BOOKINGS_KEY = 'My_bookings'
export function loadBookings(){
  try {
    const raw = localStorage.getItem(BOOKINGS_KEY)
    return raw ? JSON.parse(raw) : []
  } catch (e) {
    return []
  }
}
export function saveBookings(bookings){
  localStorage.setItem(BOOKINGS_KEY, JSON.stringify(bookings))
}
