import { Link, useLocation } from 'react-router-dom';
import { ShieldCheck, Menu, X } from 'lucide-react';
import { useState } from 'react';
import clsx from 'clsx';

const NAV_LINKS = [
  { to: '/',            label: 'Home'          },
  { to: '/search',      label: 'Check a Vendor'},
  { to: '/register',    label: 'Register'      },
];

export default function Navbar() {
  const { pathname } = useLocation();
  const [open, setOpen] = useState(false);

  return (
    <nav className="sticky top-0 z-50 bg-white/95 backdrop-blur-sm border-b border-gray-100 shadow-sm">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center gap-4">

        {/* Logo */}
        <Link to="/" className="flex items-center gap-2.5 font-display font-bold text-primary-600 text-lg shrink-0">
          <span className="w-8 h-8 bg-primary-600 rounded-lg flex items-center justify-center text-white">
            <ShieldCheck size={18} />
          </span>
          VendorCheck
        </Link>

        {/* Desktop nav */}
        <div className="hidden md:flex items-center gap-1 flex-1">
          {NAV_LINKS.map(l => (
            <Link
              key={l.to}
              to={l.to}
              className={clsx(
                'px-4 py-2 rounded-lg text-sm font-medium transition-colors duration-150',
                pathname === l.to
                  ? 'bg-primary-50 text-primary-600'
                  : 'text-gray-500 hover:text-gray-800 hover:bg-gray-50'
              )}
            >
              {l.label}
            </Link>
          ))}
        </div>

        {/* CTA */}
        <div className="hidden md:block ml-auto">
          <Link to="/register" className="btn-primary text-sm py-2 px-4">
            Get Verified Free
          </Link>
        </div>

        {/* Mobile hamburger */}
        <button
          className="md:hidden ml-auto p-2 rounded-lg text-gray-500 hover:bg-gray-100 transition-colors"
          onClick={() => setOpen(!open)}
          aria-label="Toggle menu"
        >
          {open ? <X size={20} /> : <Menu size={20} />}
        </button>
      </div>

      {/* Mobile menu */}
      {open && (
        <div className="md:hidden border-t border-gray-100 bg-white px-4 py-3 flex flex-col gap-1">
          {NAV_LINKS.map(l => (
            <Link
              key={l.to}
              to={l.to}
              onClick={() => setOpen(false)}
              className={clsx(
                'px-4 py-2.5 rounded-lg text-sm font-medium transition-colors',
                pathname === l.to
                  ? 'bg-primary-50 text-primary-600'
                  : 'text-gray-600 hover:bg-gray-50'
              )}
            >
              {l.label}
            </Link>
          ))}
          <Link
            to="/register"
            onClick={() => setOpen(false)}
            className="btn-primary mt-2 justify-center text-sm"
          >
            Get Verified Free
          </Link>
        </div>
      )}
    </nav>
  );
}
