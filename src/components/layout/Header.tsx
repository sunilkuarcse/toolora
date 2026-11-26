
import { useState } from 'react'
import { Link } from 'react-router-dom'
import {
  Sun,
  Moon,
  Zap,
  Menu,
  X,
  LogIn,
} from 'lucide-react'
import { useTheme } from '../../context/ThemeContext'

const navLinks = [
  { name: 'Home', path: '/' },
  { name: 'All Tools', path: '/tools' },
  { name: 'Pricing', path: '/pricing' },
  { name: 'About', path: '/about' },
  { name: 'Contact', path: '/contact' },
  { name: 'FAQ', path: '/faq' },
]

function Header() {
  const { theme, toggleTheme } = useTheme()
  const [menuOpen, setMenuOpen] = useState(false)

  const closeMenu = () => setMenuOpen(false)

  return (
    <header className="sticky top-0 z-50 border-b border-slate-200 bg-white/95 backdrop-blur-xl dark:border-slate-800 dark:bg-slate-900/95">

      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3 sm:px-6 lg:px-8">

        {/* Logo */}
        <Link
          to="/"
          onClick={closeMenu}
          className="flex shrink-0 items-center gap-2"
        >
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-indigo-600 text-white">
            <Zap size={23} fill="currentColor" />
          </div>

          <span className="text-xl font-extrabold tracking-tight text-indigo-700 dark:text-indigo-300 sm:text-2xl">
            Toolora
          </span>
        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden items-center gap-5 lg:flex xl:gap-7">
          {navLinks.map((link) => (
            <Link
              key={link.path}
              to={link.path}
              className="text-sm font-medium text-slate-600 transition-colors hover:text-indigo-600 dark:text-slate-300 dark:hover:text-indigo-400"
            >
              {link.name}
            </Link>
          ))}

          {/* Theme Toggle */}
          <button
            onClick={toggleTheme}
            aria-label="Toggle theme"
            className="rounded-lg border border-slate-300 p-2 transition hover:border-indigo-500 hover:text-indigo-600 dark:border-slate-700 dark:hover:text-indigo-400"
          >
            {theme === 'dark' ? <Sun size={19} /> : <Moon size={19} />}
          </button>

          {/* Sign In */}
          <button
            type="button"
            className="inline-flex items-center gap-2 rounded-xl bg-indigo-600 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-indigo-700"
          >
            <LogIn size={16} />
            Sign In
          </button>
        </nav>

        {/* Mobile Actions */}
        <div className="flex items-center gap-2 lg:hidden">

          <button
            onClick={toggleTheme}
            aria-label="Toggle theme"
            className="rounded-lg border border-slate-300 p-2 text-slate-700 transition hover:border-indigo-500 dark:border-slate-700 dark:text-slate-200"
          >
            {theme === 'dark' ? <Sun size={19} /> : <Moon size={19} />}
          </button>

          <button
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={menuOpen}
            aria-controls="mobile-navigation"
            className="rounded-lg border border-slate-300 p-2 text-slate-700 transition hover:border-indigo-500 dark:border-slate-700 dark:text-white"
          >
            {menuOpen ? <X size={21} /> : <Menu size={21} />}
          </button>

        </div>
      </div>

      {/* Mobile Navigation Menu */}
      {menuOpen && (
        <div
          id="mobile-navigation"
          className="border-t border-slate-200 bg-white px-4 pb-5 pt-3 dark:border-slate-800 dark:bg-slate-900 lg:hidden"
        >
          <nav className="mx-auto flex max-w-7xl flex-col gap-1">

            {navLinks.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                onClick={closeMenu}
                className="rounded-lg px-4 py-3 text-sm font-medium text-slate-700 transition hover:bg-indigo-50 hover:text-indigo-600 dark:text-slate-200 dark:hover:bg-indigo-500/10 dark:hover:text-indigo-400"
              >
                {link.name}
              </Link>
            ))}

            <button
              type="button"
              onClick={closeMenu}
              className="mt-3 flex items-center justify-center gap-2 rounded-xl bg-indigo-600 px-5 py-3 text-sm font-semibold text-white transition hover:bg-indigo-700"
            >
              <LogIn size={17} />
              Sign In
            </button>

          </nav>
        </div>
      )}

    </header>
  )
}

export default Header
