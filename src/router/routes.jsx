import Home from '../pages/Home.jsx'
import Menu from '../pages/Menu.jsx'
import About from '../pages/About.jsx'
import Gallery from '../pages/Gallery.jsx'
import Reservations from '../pages/Reservations.jsx'
import Contacts from '../pages/Contacts.jsx'

export const routes = [
  { path: '/', element: <Home />, key: 'home' },
  { path: '/menu', element: <Menu />, key: 'menu' },
  { path: '/about', element: <About />, key: 'about' },
  { path: '/gallery', element: <Gallery />, key: 'gallery' },
  { path: '/reservations', element: <Reservations />, key: 'reservations' },
  { path: '/contacts', element: <Contacts />, key: 'contacts' },
]

export const navItems = [
  { to: '/', key: 'home' },
  { to: '/menu', key: 'menu' },
  { to: '/about', key: 'about' },
  { to: '/gallery', key: 'gallery' },
  { to: '/reservations', key: 'reservations' },
  { to: '/contacts', key: 'contacts' },
]
