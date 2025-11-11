import { Link, useNavigate } from 'react-router-dom'
import { useAuth } from '../../context/AuthProvider'
import { useTheme } from '../../context/ThemeProvider'
import { FaSun, FaMoon, FaUser } from 'react-icons/fa'
import { useState } from 'react'

const Navbar = () => {
  const { user, logout } = useAuth()
  const { isDark, toggleTheme } = useTheme()
  const navigate = useNavigate()
  const [showMenu, setShowMenu] = useState(false)

  const handleLogout = () => {
    logout()
    navigate('/')
    setShowMenu(false)
  }

  return (
    <nav className="sticky top-0 z-50 backdrop-blur-sm bg-white/70 dark:bg-gray-900/70 shadow-md transition-colors duration-300">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-16">
          {/* Brand */}
          <Link to="/" className="flex items-center space-x-2">
            <span className="text-2xl font-bold text-blue-600 dark:text-blue-400 hover:text-blue-500 dark:hover:text-blue-300 transition">
              TravelEase
            </span>
          </Link>

          {/* Desktop Links */}
          <div className="hidden md:flex items-center space-x-6">
            <Link className="nav-link" to="/">Home</Link>
            <Link className="nav-link" to="/vehicles">All Vehicles</Link>
            {user && (
              <>
                <Link className="nav-link" to="/add-vehicle">Add Vehicle</Link>
                <Link className="nav-link" to="/my-vehicles">My Vehicles</Link>
                <Link className="nav-link" to="/my-bookings">My Bookings</Link>
              </>
            )}
          </div>

          {/* Right side buttons */}
          <div className="flex items-center space-x-3 md:space-x-4">
            <Link to="/vehicles" className="hidden md:inline-flex px-4 py-2 border border-blue-500 text-blue-500 rounded-lg hover:bg-blue-50 dark:hover:bg-gray-800 transition">
              Browse
            </Link>
            <Link
              to={user ? '/add-vehicle' : '/register'}
              className="hidden md:inline-flex px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 dark:hover:bg-blue-500 transition"
            >
              {user ? 'List Your Vehicle' : 'Get Started'}
            </Link>

            {/* Theme Toggle */}
            <button
              onClick={toggleTheme}
              className="p-2 rounded-full hover:bg-gray-100 dark:hover:bg-gray-800 transition"
              aria-label="Toggle theme"
            >
              {isDark ? (
                <FaSun className="text-yellow-500 text-xl" />
              ) : (
                <FaMoon className="text-gray-700 text-xl" />
              )}
            </button>

            {/* User Menu */}
            {user ? (
              <div className="relative">
                <button
                  onClick={() => setShowMenu(!showMenu)}
                  className="flex items-center space-x-2 p-2 rounded-full hover:bg-gray-100 dark:hover:bg-gray-800 transition"
                >
                  {user.photoURL ? (
                    <img
                      src={user.photoURL}
                      alt={user.displayName || 'User'}
                      className="w-8 h-8 rounded-full border-2 border-blue-500"
                    />
                  ) : (
                    <div className="w-8 h-8 rounded-full bg-blue-600 flex items-center justify-center">
                      <FaUser className="text-white text-sm" />
                    </div>
                  )}
                </button>

                {showMenu && (
                  <div className="absolute right-0 mt-2 w-48 bg-white dark:bg-gray-800 rounded-xl shadow-xl py-2 z-50 animate-fade-in">
                    <div className="px-4 py-2 border-b border-gray-200 dark:border-gray-700">
                      <p className="text-sm font-semibold text-gray-900 dark:text-white">
                        {user.displayName || 'User'}
                      </p>
                      <p className="text-xs text-gray-500 dark:text-gray-400">
                        {user.email}
                      </p>
                    </div>
                    <button
                      onClick={handleLogout}
                      className="w-full text-left px-4 py-2 text-sm text-red-600 dark:text-red-400 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-b-lg"
                    >
                      Logout
                    </button>
                  </div>
                )}
              </div>
            ) : (
              <div className="flex items-center space-x-2">
                <Link
                  to="/login"
                  className="px-4 py-2 text-blue-600 dark:text-blue-400 hover:bg-blue-50 dark:hover:bg-gray-800 rounded-lg transition"
                >
                  Login
                </Link>
                <Link
                  to="/register"
                  className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 dark:hover:bg-blue-500 transition"
                >
                  Register
                </Link>
              </div>
            )}
          </div>

          {/* Mobile menu button */}
          <button
            className="md:hidden p-2"
            onClick={() => setShowMenu(!showMenu)}
          >
            <svg
              className="w-6 h-6"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M4 6h16M4 12h16M4 18h16"
              />
            </svg>
          </button>
        </div>

        {/* Mobile Menu */}
        {showMenu && (
          <div className="md:hidden py-4 border-t border-gray-200 dark:border-gray-700 space-y-2 animate-fade-in">
            <Link to="/" className="block py-2 px-2 rounded hover:bg-gray-100 dark:hover:bg-gray-800" onClick={() => setShowMenu(false)}>Home</Link>
            <Link to="/vehicles" className="block py-2 px-2 rounded hover:bg-gray-100 dark:hover:bg-gray-800" onClick={() => setShowMenu(false)}>All Vehicles</Link>
            {user && (
              <>
                <Link to="/add-vehicle" className="block py-2 px-2 rounded hover:bg-gray-100 dark:hover:bg-gray-800" onClick={() => setShowMenu(false)}>Add Vehicle</Link>
                <Link to="/my-vehicles" className="block py-2 px-2 rounded hover:bg-gray-100 dark:hover:bg-gray-800" onClick={() => setShowMenu(false)}>My Vehicles</Link>
                <Link to="/my-bookings" className="block py-2 px-2 rounded hover:bg-gray-100 dark:hover:bg-gray-800" onClick={() => setShowMenu(false)}>My Bookings</Link>
                <button onClick={handleLogout} className="block w-full text-left py-2 px-2 text-red-600 dark:text-red-400 hover:bg-gray-100 dark:hover:bg-gray-800 rounded">
                  Logout
                </button>
              </>
            )}
          </div>
        )}
      </div>
    </nav>
  )
}

export default Navbar
