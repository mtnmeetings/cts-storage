import { Link } from "react-router-dom"
import logo from "../../assets/images/cts-logo.png"

export default function Navbar() {
  return (
    <nav className="bg-white border-b border-gray-200 shadow-sm">

      <div className="max-w-6xl mx-auto flex items-center justify-between px-6 py-3">

        {/* LOGO */}

        <Link to="/" className="flex items-center gap-3">

          <img
            src={logo}
            alt="CTS Storage"
            className="h-12 w-auto"
          />

        </Link>

        {/* NAV LINKS */}

        <div className="flex gap-6 text-gray-700 font-medium">

          <Link
            to="/"
            className="hover:text-blue-700 transition"
          >
            Home
          </Link>

          <Link
            to="/pricing"
            className="hover:text-blue-700 transition"
          >
            Pricing
          </Link>

          <Link
            to="/pay"
            className="bg-blue-700 text-white px-4 py-2 rounded-lg hover:bg-blue-800 transition"
          >
            Pay Bill
          </Link>

        </div>

      </div>

    </nav>
  )
}