
import { Link } from 'react-router-dom'
import {
  Zap,
  ShieldCheck,
  Target,
  Eye,
  FileText,
  Image,
  Calculator,
  Sparkles,
  ArrowRight,
  Heart,
  Globe,
} from 'lucide-react'

const values = [
  {
    icon: Zap,
    title: 'Simplicity',
    description:
      'We believe everyday digital tasks should be simple, accessible and easy for everyone.',
    color: 'bg-indigo-100 text-indigo-600 dark:bg-indigo-500/10 dark:text-indigo-400',
  },
  {
    icon: ShieldCheck,
    title: 'Privacy First',
    description:
      'We aim to build a reliable experience that respects user privacy and data security.',
    color: 'bg-green-100 text-green-600 dark:bg-green-500/10 dark:text-green-400',
  },
  {
    icon: Globe,
    title: 'Accessibility',
    description:
      'Our goal is to make useful online tools accessible from anywhere, on any device.',
    color: 'bg-violet-100 text-violet-600 dark:bg-violet-500/10 dark:text-violet-400',
  },
]

const services = [
  {
    icon: FileText,
    title: 'PDF Tools',
    description: 'Merge, split, compress and convert PDF documents.',
  },
  {
    icon: Image,
    title: 'Image Tools',
    description: 'Resize, compress and convert images easily.',
  },
  {
    icon: Calculator,
    title: 'Calculators',
    description: 'Solve everyday calculations quickly and accurately.',
  },
  {
    icon: Sparkles,
    title: 'Productivity Tools',
    description: 'Useful tools that make everyday work easier.',
  },
]

function About() {
  return (
    <main className="min-h-screen overflow-hidden bg-slate-50 dark:bg-slate-950">

      {/* Hero */}
      <section className="relative overflow-hidden bg-gradient-to-br from-indigo-50 via-white to-violet-100 px-4 py-14 dark:from-slate-950 dark:via-slate-950 dark:to-indigo-950/40 sm:px-6 sm:py-20 md:py-28">
        <div className="pointer-events-none absolute -right-20 top-0 h-56 w-56 rounded-full bg-violet-400/20 blur-3xl sm:h-72 sm:w-72" />

        <div className="relative mx-auto max-w-4xl text-center">
          <div className="mb-5 inline-flex items-center gap-2 rounded-full bg-indigo-100 px-3 py-2 text-xs font-semibold text-indigo-700 dark:bg-indigo-500/10 dark:text-indigo-300 sm:mb-6 sm:px-4 sm:text-sm">
            <Heart size={16} />
            About Toolora
          </div>

          <h1 className="text-3xl font-extrabold leading-tight tracking-tight text-slate-900 dark:text-white min-[420px]:text-4xl sm:text-5xl md:text-6xl">
            Making everyday work
            <span className="block text-indigo-600 dark:text-indigo-400">
              simple and smarter.
            </span>
          </h1>

          <p className="mx-auto mt-5 max-w-2xl text-sm leading-7 text-slate-600 dark:text-slate-400 sm:mt-6 sm:text-lg sm:leading-8">
            Toolora brings essential online tools together in one convenient
            place. Our goal is to help people save time and complete everyday
            digital tasks with ease.
          </p>

          <Link
            to="/tools"
            className="mt-7 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-indigo-600 px-6 py-3.5 text-sm font-semibold text-white transition hover:bg-indigo-700 sm:mt-9 sm:w-auto sm:px-7 sm:text-base"
          >
            Explore Our Tools <ArrowRight size={18} />
          </Link>
        </div>
      </section>

      {/* Introduction */}
      <section className="px-4 py-14 sm:px-6 sm:py-20">
        <div className="mx-auto grid max-w-7xl items-center gap-8 sm:gap-12 md:grid-cols-2">

          <div className="min-w-0">
            <p className="text-xs font-bold uppercase tracking-wider text-indigo-600 sm:text-sm">
              Who We Are
            </p>

            <h2 className="mt-3 text-2xl font-bold leading-tight text-slate-900 dark:text-white min-[420px]:text-3xl sm:text-4xl">
              One platform.
              <span className="block text-indigo-600 dark:text-indigo-400">
                Multiple solutions.
              </span>
            </h2>

            <p className="mt-5 text-sm leading-7 text-slate-600 dark:text-slate-400 sm:mt-6 sm:text-base sm:leading-8">
              Toolora is an online tools platform designed to make common
              digital tasks easier. From managing PDF documents and images
              to performing calculations and working with text, we bring
              useful solutions together.
            </p>

            <p className="mt-4 text-sm leading-7 text-slate-600 dark:text-slate-400 sm:text-base sm:leading-8">
              We are building Toolora with a focus on usability, accessibility
              and a smooth experience across desktop and mobile devices.
            </p>
          </div>

          <div className="min-w-0 rounded-2xl border border-indigo-100 bg-gradient-to-br from-indigo-100 to-violet-100 p-4 dark:border-indigo-900 dark:from-indigo-950/60 dark:to-violet-950/40 sm:rounded-3xl sm:p-8 md:p-10 lg:p-12">
            <div className="grid grid-cols-2 gap-3 sm:gap-4">

              <div className="min-w-0 rounded-xl bg-white p-4 shadow-sm dark:bg-slate-900 sm:rounded-2xl sm:p-6">
                <FileText size={26} className="text-indigo-600 dark:text-indigo-400 sm:h-[30px] sm:w-[30px]" />
                <p className="mt-3 font-bold text-slate-900 dark:text-white sm:mt-4">PDF</p>
                <p className="mt-1 text-xs text-slate-500 dark:text-slate-400 sm:text-sm">Document tools</p>
              </div>

              <div className="mt-5 min-w-0 rounded-xl bg-white p-4 shadow-sm dark:bg-slate-900 sm:mt-8 sm:rounded-2xl sm:p-6">
                <Image size={26} className="text-purple-600 dark:text-purple-400 sm:h-[30px] sm:w-[30px]" />
                <p className="mt-3 font-bold text-slate-900 dark:text-white sm:mt-4">Images</p>
                <p className="mt-1 text-xs text-slate-500 dark:text-slate-400 sm:text-sm">Image tools</p>
              </div>

              <div className="min-w-0 rounded-xl bg-white p-4 shadow-sm dark:bg-slate-900 sm:rounded-2xl sm:p-6">
                <Calculator size={26} className="text-green-600 dark:text-green-400 sm:h-[30px] sm:w-[30px]" />
                <p className="mt-3 font-bold text-slate-900 dark:text-white sm:mt-4">Calculate</p>
                <p className="mt-1 text-xs text-slate-500 dark:text-slate-400 sm:text-sm">Smart calculators</p>
              </div>

              <div className="mt-5 min-w-0 rounded-xl bg-white p-4 shadow-sm dark:bg-slate-900 sm:mt-8 sm:rounded-2xl sm:p-6">
                <Sparkles size={26} className="text-orange-600 dark:text-orange-400 sm:h-[30px] sm:w-[30px]" />
                <p className="mt-3 font-bold text-slate-900 dark:text-white sm:mt-4">Productivity</p>
                <p className="mt-1 text-xs text-slate-500 dark:text-slate-400 sm:text-sm">Everyday solutions</p>
              </div>

            </div>
          </div>

        </div>
      </section>

      {/* Mission and Vision */}
      <section className="bg-white px-4 py-14 dark:bg-slate-900/50 sm:px-6 sm:py-20">
        <div className="mx-auto grid max-w-7xl gap-4 sm:gap-6 md:grid-cols-2">

          <div className="rounded-2xl border border-slate-200 p-6 dark:border-slate-800 sm:rounded-3xl sm:p-10">
            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-indigo-100 text-indigo-600 dark:bg-indigo-500/10 dark:text-indigo-400 sm:h-14 sm:w-14 sm:rounded-2xl">
              <Target size={26} />
            </div>

            <h2 className="mt-5 text-xl font-bold text-slate-900 dark:text-white sm:mt-6 sm:text-2xl">
              Our Mission
            </h2>

            <p className="mt-3 text-sm leading-7 text-slate-600 dark:text-slate-400 sm:mt-4 sm:text-base sm:leading-8">
              To make everyday digital tasks easier by bringing essential
              online tools together in one simple, convenient and accessible
              platform.
            </p>
          </div>

          <div className="rounded-2xl border border-slate-200 p-6 dark:border-slate-800 sm:rounded-3xl sm:p-10">
            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-violet-100 text-violet-600 dark:bg-violet-500/10 dark:text-violet-400 sm:h-14 sm:w-14 sm:rounded-2xl">
              <Eye size={26} />
            </div>

            <h2 className="mt-5 text-xl font-bold text-slate-900 dark:text-white sm:mt-6 sm:text-2xl">
              Our Vision
            </h2>

            <p className="mt-3 text-sm leading-7 text-slate-600 dark:text-slate-400 sm:mt-4 sm:text-base sm:leading-8">
              To grow into a trusted online tools destination where people
              can find practical digital solutions whenever they need them.
            </p>
          </div>

        </div>
      </section>

      {/* Values */}
      <section className="px-4 py-14 sm:px-6 sm:py-20">
        <div className="mx-auto max-w-7xl">

          <div className="mb-8 text-center sm:mb-12">
            <p className="text-xs font-bold uppercase tracking-wider text-indigo-600 sm:text-sm">
              What Matters To Us
            </p>

            <h2 className="mt-3 text-2xl font-bold text-slate-900 dark:text-white sm:text-3xl">
              Our Core Values
            </h2>
          </div>

          <div className="grid gap-4 min-[640px]:grid-cols-2 md:grid-cols-3 sm:gap-6">
            {values.map((value) => {
              const Icon = value.icon

              return (
                <div
                  key={value.title}
                  className="min-w-0 rounded-2xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900 sm:p-7"
                >
                  <div className={`flex h-11 w-11 items-center justify-center rounded-xl ${value.color} sm:h-12 sm:w-12`}>
                    <Icon size={23} />
                  </div>

                  <h3 className="mt-4 text-lg font-bold text-slate-900 dark:text-white sm:mt-5 sm:text-xl">
                    {value.title}
                  </h3>

                  <p className="mt-3 text-sm leading-7 text-slate-500 dark:text-slate-400">
                    {value.description}
                  </p>
                </div>
              )
            })}
          </div>

        </div>
      </section>

      {/* What We Offer */}
      <section className="bg-slate-100 px-4 py-14 dark:bg-slate-900/50 sm:px-6 sm:py-20">
        <div className="mx-auto max-w-7xl">

          <div className="mb-8 text-center sm:mb-12">
            <p className="text-xs font-bold uppercase tracking-wider text-indigo-600 sm:text-sm">
              What We Offer
            </p>

            <h2 className="mt-3 text-2xl font-bold text-slate-900 dark:text-white sm:text-3xl">
              Tools for everyday needs
            </h2>
          </div>

          <div className="grid gap-4 min-[420px]:grid-cols-2 lg:grid-cols-4 sm:gap-5">
            {services.map((service) => {
              const Icon = service.icon

              return (
                <div
                  key={service.title}
                  className="min-w-0 rounded-2xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900 sm:p-6"
                >
                  <Icon size={27} className="text-indigo-600 dark:text-indigo-400" />

                  <h3 className="mt-4 font-bold text-slate-900 dark:text-white sm:mt-5">
                    {service.title}
                  </h3>

                  <p className="mt-2 text-sm leading-6 text-slate-500 dark:text-slate-400">
                    {service.description}
                  </p>
                </div>
              )
            })}
          </div>

        </div>
      </section>

      {/* CTA */}
      <section className="px-4 py-14 sm:px-6 sm:py-20">
        <div className="mx-auto max-w-5xl rounded-2xl bg-gradient-to-r from-indigo-600 to-violet-600 px-5 py-10 text-center sm:rounded-3xl sm:px-12 sm:py-14">

          <h2 className="text-2xl font-bold text-white sm:text-3xl md:text-4xl">
            Let's make work simpler.
          </h2>

          <p className="mx-auto mt-4 max-w-xl text-sm leading-7 text-indigo-100 sm:text-base">
            Explore our collection of online tools and find the right
            solution for your everyday tasks.
          </p>

          <Link
            to="/tools"
            className="mt-7 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-white px-6 py-3.5 text-sm font-bold text-indigo-700 transition hover:bg-indigo-50 sm:mt-8 sm:w-auto sm:px-7 sm:text-base"
          >
            Explore Toolora <ArrowRight size={18} />
          </Link>

        </div>
      </section>

    </main>
  )
}

export default About
