
import { Link } from 'react-router-dom'
import {
  Zap,
  ArrowRight,
  Mail,
  FileText,
  Image,
  Calculator,
  Type,
  BriefcaseBusiness,
  Heart,
  ShieldCheck,
  Sparkles,
  Bell,
} from 'lucide-react'

const linkClass =
  'group inline-flex w-fit items-center gap-2 text-sm text-slate-500 transition-all duration-200 hover:translate-x-1 hover:text-indigo-500 dark:text-slate-400 dark:hover:text-indigo-400'

function Footer() {
  return (
    <footer className="border-t border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-950">

      {/* Main Footer */}
      <div className="mx-auto max-w-7xl px-5 pb-12 pt-14 sm:px-6 sm:pt-16">

        <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-5 lg:gap-8">

          {/* Brand Section */}
          <div className="lg:col-span-2">
            <Link to="/" className="group inline-flex items-center gap-2">
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-indigo-600 text-white shadow-lg shadow-indigo-600/20 transition duration-300 group-hover:rotate-6 group-hover:scale-105">
                <Zap size={25} fill="currentColor" />
              </div>

              <span className="text-2xl font-extrabold tracking-tight text-slate-900 dark:text-white">
                Toolora
              </span>
            </Link>

            <p className="mt-5 max-w-sm text-sm leading-7 text-slate-500 dark:text-slate-400">
              All Your Essential Tools in One Place. Make your daily digital
              tasks easier with simple, useful and accessible online tools.
            </p>

            <Link
              to="/tools"
              className="mt-6 inline-flex items-center gap-2 rounded-xl bg-indigo-600 px-5 py-3 text-sm font-semibold text-white shadow-lg shadow-indigo-600/20 transition duration-300 hover:-translate-y-0.5 hover:bg-indigo-700 hover:shadow-indigo-600/30"
            >
              Explore All Tools
              <ArrowRight size={17} className="transition-transform group-hover:translate-x-1" />
            </Link>

            <div className="mt-7 flex items-center gap-2 text-sm text-slate-500 dark:text-slate-400">
              <ShieldCheck size={17} className="shrink-0 text-indigo-500" />
              Simple tools for everyday tasks
            </div>
          </div>

          {/* Explore */}
          <div>
            <h3 className="font-bold text-slate-900 dark:text-white">
              Explore
            </h3>

            <div className="mt-6 flex flex-col gap-4">
              <Link to="/" className={linkClass}>Home</Link>
              <Link to="/tools" className={linkClass}>All Tools</Link>
              <Link to="/about" className={linkClass}>About Us</Link>
              <Link to="/pricing" className={linkClass}>Pricing</Link>
              <Link to="/faq" className={linkClass}>FAQs</Link>
            </div>
          </div>

          {/* Tool Categories */}
          <div>
            <h3 className="font-bold text-slate-900 dark:text-white">
              Tool Categories
            </h3>

            <div className="mt-6 flex flex-col gap-4">
              <Link to="/tools" className={linkClass}>
                <FileText size={16} /> PDF Tools
              </Link>

              <Link to="/tools" className={linkClass}>
                <Image size={16} /> Image Tools
              </Link>

              <Link to="/tools" className={linkClass}>
                <Type size={16} /> Text Tools
              </Link>

              <Link to="/tools" className={linkClass}>
                <Calculator size={16} /> Calculators
              </Link>

              <Link to="/tools" className={linkClass}>
                <BriefcaseBusiness size={16} /> Productivity
              </Link>
            </div>
          </div>

          {/* Support & Legal */}
          <div>
            <h3 className="font-bold text-slate-900 dark:text-white">
              Support & Legal
            </h3>

            <div className="mt-6 flex flex-col gap-4">
              <Link to="/contact" className={linkClass}>
                <Mail size={16} /> Contact Us
              </Link>

              <Link to="/faq" className={linkClass}>Help Center</Link>
              <Link to="/privacy-policy" className={linkClass}>Privacy Policy</Link>
              <Link to="/terms" className={linkClass}>Terms & Conditions</Link>
              <Link to="/disclaimer" className={linkClass}>Disclaimer</Link>
            </div>
          </div>

        </div>

        {/* Newsletter / Updates Section */}
        <div className="mt-14 flex flex-col gap-5 rounded-2xl border border-indigo-100 bg-gradient-to-br from-indigo-50 to-violet-50 p-6 dark:border-indigo-500/20 dark:from-indigo-500/10 dark:to-violet-500/5 sm:p-8 md:flex-row md:items-center md:justify-between">

          <div className="flex items-start gap-4">
            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-indigo-600 text-white shadow-lg shadow-indigo-600/20">
              <Bell size={21} />
            </div>

            <div>
              <h3 className="text-lg font-bold text-slate-900 dark:text-white">
                Stay updated with Toolora
              </h3>

              <p className="mt-2 max-w-lg text-sm leading-6 text-slate-600 dark:text-slate-400">
                New tools and useful updates are on the way. Stay connected with us.
              </p>
            </div>
          </div>

          <Link
            to="/contact"
            className="inline-flex shrink-0 items-center justify-center gap-2 rounded-xl border border-indigo-600 bg-indigo-600 px-5 py-3 text-sm font-semibold text-white transition duration-300 hover:-translate-y-0.5 hover:bg-indigo-700"
          >
            Get Updates <ArrowRight size={17} />
          </Link>
        </div>

        {/* Main CTA */}
        <div className="relative mt-8 overflow-hidden rounded-2xl border border-indigo-200 bg-white p-7 dark:border-indigo-500/20 dark:bg-slate-900 sm:p-9">

          <div className="pointer-events-none absolute -right-16 -top-20 h-52 w-52 rounded-full bg-indigo-500/10 blur-3xl" />

          <div className="relative flex flex-col justify-between gap-6 md:flex-row md:items-center">
            <div>
              <div className="mb-3 inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-indigo-600 dark:text-indigo-400">
                <Sparkles size={15} /> Work Smarter
              </div>

              <h3 className="text-xl font-bold text-slate-900 dark:text-white sm:text-2xl">
                Make your work easier with Toolora
              </h3>

              <p className="mt-2 text-sm leading-6 text-slate-600 dark:text-slate-400">
                Discover useful tools designed to simplify your everyday tasks.
              </p>
            </div>

            <Link
              to="/tools"
              className="inline-flex shrink-0 items-center justify-center gap-2 rounded-xl bg-indigo-600 px-6 py-3.5 text-sm font-semibold text-white shadow-lg shadow-indigo-600/20 transition duration-300 hover:-translate-y-0.5 hover:bg-indigo-700"
            >
              Browse Tools <ArrowRight size={17} />
            </Link>
          </div>
        </div>

      </div>

      {/* Bottom Footer */}
      <div className="border-t border-slate-200 dark:border-slate-800">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 px-5 py-7 text-center sm:px-6 md:flex-row md:text-left">

          <p className="text-sm text-slate-500 dark:text-slate-400">
            © {new Date().getFullYear()} Toolora. All rights reserved.
          </p>

          <p className="flex items-center gap-1.5 text-sm text-slate-500 dark:text-slate-400">
            Made with
            <Heart size={15} className="fill-rose-500 text-rose-500" />
            for everyone.
          </p>

          <Link
            to="/contact"
            className="text-sm font-semibold text-indigo-600 transition-colors hover:text-indigo-700 dark:text-indigo-400 dark:hover:text-indigo-300"
          >
            Get in Touch →
          </Link>

        </div>
      </div>

    </footer>
  )
}

export default Footer
