import React from 'react'
import { Link } from 'react-router-dom'

const Footer = () => {
  return (
    <footer className="bg-gray-950 text-gray-300">

      {/* Main Footer */}
      <div className="max-w-7xl mx-auto px-6 sm:px-10 py-14">

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">

          {/* Brand Section */}
          <div>
            <Link to="/" className="inline-block text-3xl font-extrabold tracking-tight">
              <span className="text-indigo-500">Mega</span>
              <span className="text-white">Blog.</span>
            </Link>

            <p className="mt-5 text-gray-400 text-sm leading-7 max-w-sm">
              Share your thoughts, explore new ideas, and connect
              with a community of passionate writers. Your stories
              deserve to be heard.
            </p>

            <div className="mt-6 flex items-center gap-3">
              <span className="w-10 h-1 bg-indigo-500 rounded-full"></span>
              <span className="text-xs uppercase tracking-widest text-gray-500 font-semibold">
                Write. Share. Inspire.
              </span>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-white text-lg font-bold mb-6">
              Quick Links
            </h3>

            <ul className="space-y-4 text-sm">
              <li>
                <Link to="/" className="hover:text-indigo-400 transition-colors">
                  Home
                </Link>
              </li>
              <li>
                <Link to="/all-posts" className="hover:text-indigo-400 transition-colors">
                  Explore Blogs
                </Link>
              </li>
              <li>
                <Link to="/login" className="hover:text-indigo-400 transition-colors">
                  Login
                </Link>
              </li>
              <li>
                <Link to="/signup" className="hover:text-indigo-400 transition-colors">
                  Create Account
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact Section */}
          <div>
            <h3 className="text-white text-lg font-bold mb-6">
              Stay Connected
            </h3>

            <p className="text-sm text-gray-400 leading-7 mb-5">
              Have something to share? Start writing and become
              part of our blogging community.
            </p>

            <Link
              to="/all-posts"
              className="inline-flex items-center gap-2 px-5 py-3 bg-indigo-600 hover:bg-indigo-700 text-white text-sm font-semibold rounded-xl transition-all duration-300 hover:-translate-y-1 shadow-lg shadow-indigo-950/30"
            >
              Explore Blogs
              <span>→</span>
            </Link>
          </div>

        </div>

      </div>

      {/* Bottom Footer */}
      <div className="border-t border-gray-800">
        <div className="max-w-7xl mx-auto px-6 sm:px-10 py-6 flex flex-col sm:flex-row items-center justify-between gap-4">

          <p className="text-sm text-gray-500 text-center">
            © {new Date().getFullYear()} MegaBlog. All rights reserved.
          </p>

          <p className="text-sm text-gray-500">
            Made with <span className="text-red-500">♥</span> using React & Appwrite
          </p>

        </div>
      </div>

    </footer>
  )
}

export default Footer
