const mockDestinations = [
  { id: 'nyc', name: 'New York', image: 'https://images.unsplash.com/photo-1549924231-f129b911e442?w=1200' },
  { id: 'london', name: 'London', image: 'https://images.pexels.com/photos/672532/pexels-photo-672532.jpeg?_gl=1*1srdzcd*_ga*NDY1Nzc3MC4xNzU4Mjk0NTAy*_ga_8JE65Q40S6*czE3NTk2Njc4OTUkbzIkZzEkdDE3NTk2Njg2OTMkajU0JGwwJGgw' },
  { id: 'paris', name: 'Paris', image: 'https://images.unsplash.com/photo-1502602898657-3e91760cbb34?w=1200' },
  { id: 'rome', name: 'Rome', image: 'https://images.unsplash.com/photo-1509395176047-4a66953fd231?w=1200' }
]

const mockTours = [
  { id: 1, destination: 'nyc', title: 'Statue of Liberty & Harbor Cruise', price: 49, length: '3 hours', image: 'https://images.unsplash.com/photo-1544025162-d76694265947?w=1000', short: 'Boat cruise + guided visit to Lady Liberty.' },
  { id: 2, destination: 'nyc', title: 'Big Apple City Highlights', price: 69, length: '5 hours', image: 'https://images.unsplash.com/photo-1494526585095-c41746248156?w=1000', short: 'Hop-on hop-off style coach tour of Manhattan highlights.' },
  { id: 3, destination: 'london', title: 'Classic London Sightseeing', price: 59, length: '4 hours', image: 'https://images.unsplash.com/photo-1482192596544-9eb780fc7f66?w=1000', short: 'See Big Ben, Westminster & the River Thames.' },
  { id: 4, destination: 'paris', title: 'Eiffel Tower Skip-the-line', price: 89, length: '2 hours', image: 'https://images.unsplash.com/photo-1508057198894-247b23fe5ade?w=1000', short: 'Priority entry & guided summit experience.' },
  { id: 5, destination: 'rome', title: 'Colosseum Underground Tour', price: 79, length: '3 hours', image: 'https://www.walksofitaly.com/blog/wp-content/uploads/2012/04/Colosseum-Underground.jpg', short: 'Access underground levels and learn ancient history.' }
]

export function fetchDestinations(){ return new Promise(res => setTimeout(() => res(mockDestinations), 300)) }
export function fetchTours(){ return new Promise(res => setTimeout(() => res(mockTours), 400)) }
export function fetchTourById(id){ return new Promise(res => setTimeout(() => res(mockTours.find(t => String(t.id) === String(id))), 250)) }
