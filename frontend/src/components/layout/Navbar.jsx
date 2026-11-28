
import { useState } from 'react'
import { NavLink } from 'react-router-dom'
import {
  House,
  ChartNoAxesCombined,
  Layers,
  Info,
  Menu,
  X
} from 'lucide-react'

const navigationItems = [
  { name: 'Assessment', path: '/', icon: House },
  { name: 'Analytics', path: '/analytics', icon: ChartNoAxesCombined },
  { name: 'Model', path: '/model', icon: Layers },
  { name: 'About', path: '/about', icon: Info }
]

function Navbar() {

  // Controls mobile navigation visibility.
  const [menuOpen, setMenuOpen] = useState(false)

  return (
    <header className="sticky top-0 z-50
                       border-b border-white/80
                       bg-surface-main/95
                       backdrop-blur-xl shadow-sm">

      <div className="max-w-[1600px] mx-auto
                      px-4 lg:px-10 py-3">

        <div className="flex items-center justify-between gap-3">

          {/* Application branding */}
          <NavLink
            to="/"
            onClick={() => setMenuOpen(false)}
            className="flex items-center gap-2 min-w-0"
          >
            <svg
              viewBox="0 0 44 44"
              className="w-9 h-9 lg:w-11 lg:h-11 shrink-0"
              aria-hidden="true"
            >
              <rect x="3" y="19" width="35" height="22"
                    rx="7" fill="#056456" />
              <rect x="3" y="10" width="35" height="22"
                    rx="7" fill="#079982" />
              <rect x="3" y="2" width="35" height="21"
                    rx="7" fill="#55BFA5" />
              <rect x="22" y="15" width="18" height="9"
                    rx="4" fill="#E1F6EB" />
              <path d="M9 32 H28" stroke="white"
                    strokeWidth="2" opacity=".8" />
            </svg>

            <span className="text-sm sm:text-xl lg:text-2xl
                             font-bold tracking-tight
                             text-ink-primary">
              Credit Risk Assessment
            </span>
          </NavLink>

          {/* Desktop navigation */}
          <nav
            aria-label="Desktop navigation"
            className="hidden lg:flex items-center gap-3"
          >
            {navigationItems.map(({ name, path, icon: Icon }) => (
              <NavLink
                key={path}
                to={path}
                end={path === '/'}
                className={({ isActive }) =>
                  `flex items-center gap-2 px-5 py-3
                   rounded-2xl text-sm font-semibold
                   transition-all duration-200
                   ${
                     isActive
                       ? 'bg-linear-to-r from-brand-primary to-[#51418B] text-white shadow-md'
                       : 'text-ink-primary hover:bg-surface-lavender'
                   }`
                }
              >
                <Icon size={20} strokeWidth={1.8} />
                <span>{name}</span>
              </NavLink>
            ))}
          </nav>

          {/* Mobile hamburger button */}
          <button
            type="button"
            onClick={() => setMenuOpen(previous => !previous)}
            aria-label={menuOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={menuOpen}
            aria-controls="mobile-navigation"
            className="lg:hidden shrink-0
                       w-11 h-11 flex items-center justify-center
                       rounded-xl bg-surface-lavender
                       text-brand-primary"
          >
            {menuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>

        </div>

        {/* Mobile navigation dropdown */}
        {menuOpen && (
          <nav
            id="mobile-navigation"
            aria-label="Mobile navigation"
            className="lg:hidden mt-3 p-2
                       bg-white rounded-2xl
                       shadow-panel space-y-1"
          >
            {navigationItems.map(({ name, path, icon: Icon }) => (
              <NavLink
                key={path}
                to={path}
                end={path === '/'}
                onClick={() => setMenuOpen(false)}
                className={({ isActive }) =>
                  `flex items-center gap-3 px-4 py-3
                   rounded-xl text-sm font-semibold
                   transition-colors
                   ${
                     isActive
                       ? 'bg-brand-primary text-white'
                       : 'text-ink-primary hover:bg-surface-lavender'
                   }`
                }
              >
                <Icon size={20} />
                <span>{name}</span>
              </NavLink>
            ))}
          </nav>
        )}

      </div>
    </header>
  )
}

export default Navbar
