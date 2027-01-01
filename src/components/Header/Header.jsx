
import React, { useState } from 'react'
import { Link, NavLink } from 'react-router-dom'
import { useSelector } from 'react-redux'
import { Container, LogoutBtn } from '../index'

const Header = () => {
  const authStatus = useSelector((state) => state.auth.status)
  const [menuOpen, setMenuOpen] = useState(false)

  const navItems = [
    { name: 'Home', slug: '/', active: true },
    { name: 'Login', slug: '/login', active: !authStatus },
    { name: 'Signup', slug: '/signup', active: !authStatus },
    { name: 'All Posts', slug: '/all-posts', active: authStatus },
    { name: 'Add Post', slug: '/add-post', active: authStatus }
  ]

  return (
    <header className="sticky top-0 z-50 w-full bg-white border-b border-gray-100 shadow-sm">
      <Container>
        <nav className="flex items-center justify-between h-20">

          {/* Logo */}
          <Link to="/" className="text-3xl font-extrabold tracking-tight">
            <span className="text-indigo-600">Mega</span>
            <span className="text-gray-900">Blog.</span>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-2">
            {navItems.map((item) => item.active && (
              <NavLink
                key={item.name}
                to={item.slug}
                end={item.slug === '/'}
                className={({ isActive }) =>
                  `px-4 py-2 rounded-xl text-sm font-semibold transition ${isActive
                    ? 'bg-indigo-50 text-indigo-600'
                    : 'text-gray-600 hover:bg-gray-50 hover:text-indigo-600'
                  }`
                }
              >
                {item.name}
              </NavLink>
            ))}

            {authStatus && <LogoutBtn />}
          </div>

          {/* Mobile Menu Button */}
          <button
            type="button"
            onClick={() => setMenuOpen(!menuOpen)}
            className="md:hidden p-2 text-gray-700 rounded-lg hover:bg-gray-100"
            aria-label="Toggle menu"
          >
            {menuOpen ? '✕' : '☰'}
          </button>
        </nav>

        {/* Mobile Navigation */}
        {menuOpen && (
          <div className="md:hidden pb-5 border-t border-gray-100 pt-4">
            <div className="flex flex-col gap-2">
              {navItems.map((item) => item.active && (
                <NavLink
                  key={item.name}
                  to={item.slug}
                  end={item.slug === '/'}
                  onClick={() => setMenuOpen(false)}
                  className={({ isActive }) =>
                    `px-4 py-3 rounded-lg font-medium ${isActive
                      ? 'bg-indigo-50 text-indigo-600'
                      : 'text-gray-600 hover:bg-gray-50'
                    }`
                  }
                >
                  {item.name}
                </NavLink>
              ))}

              {authStatus && (
                <div className="px-4 pt-2">
                  <LogoutBtn />
                </div>
              )}
            </div>
          </div>
        )}
      </Container>
    </header>
  )
}

export default Header
