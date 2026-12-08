import { NavLink } from 'react-router-dom'
import { CloudSun } from 'lucide-react'

function Navbar() {
  return (
    <header className="navbar">
      <div className="nav-container">

        <NavLink to="/" className="brand">
          <CloudSun size={28} />
          <span>WeatherNow</span>
        </NavLink>

        <nav className="nav-links" aria-label="Main navigation">
          <NavLink to="/" end>
            Home
          </NavLink>

          <NavLink to="/about">
            About
          </NavLink>

          <NavLink to="/contact">
            Contact
          </NavLink>
        </nav>

      </div>
    </header>
  )
}

export default Navbar