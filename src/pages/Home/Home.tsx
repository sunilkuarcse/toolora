
import { useState } from 'react'
import { Link } from 'react-router-dom'
import {
  Search,
  FileText,
  Image,
  Calculator,
  QrCode,
  ArrowRight,
  ShieldCheck,
  Zap,
  Globe,
  FilePlus,
  Minimize2,
  Type,
  Star,
} from 'lucide-react'

const categories = [
  {
    name: 'PDF Tools',
    description: 'Manage your PDF documents easily',
    icon: FileText,
    color: 'bg-red-100 text-red-600 dark:bg-red-500/10 dark:text-red-400',
    count: '5 Tools',
  },
  {
    name: 'Image Tools',
    description: 'Compress, resize and convert images',
    icon: Image,
    color: 'bg-purple-100 text-purple-600 dark:bg-purple-500/10 dark:text-purple-400',
    count: '4 Tools',
  },
  {
    name: 'Text Tools',
    description: 'Make text editing simple and fast',
    icon: Type,
    color: 'bg-blue-100 text-blue-600 dark:bg-blue-500/10 dark:text-blue-400',
    count: '4 Tools',
  },
  {
    name: 'Calculators',
    description: 'Calculate anything in seconds',
    icon: Calculator,
    color: 'bg-green-100 text-green-600 dark:bg-green-500/10 dark:text-green-400',
    count: '4 Tools',
  },
  {
    name: 'Productivity',
    description: 'Useful tools for everyday tasks',
    icon: QrCode,
    color: 'bg-orange-100 text-orange-600 dark:bg-orange-500/10 dark:text-orange-400',
    count: '3 Tools',
  },
]

const popularTools = [
  {
    name: 'Merge PDF',
    description: 'Combine multiple PDF files into one document.',
    icon: FilePlus,
    category: 'PDF Tools',
    color: 'bg-red-100 text-red-600 dark:bg-red-500/10 dark:text-red-400',
  },
  {
    name: 'Compress PDF',
    description: 'Reduce PDF file size without unnecessary hassle.',
    icon: Minimize2,
    category: 'PDF Tools',
    color: 'bg-orange-100 text-orange-600 dark:bg-orange-500/10 dark:text-orange-400',
  },
  {
    name: 'Image Compressor',
    description: 'Compress images while maintaining good quality.',
    icon: Image,
    category: 'Image Tools',
    color: 'bg-purple-100 text-purple-600 dark:bg-purple-500/10 dark:text-purple-400',
  },
  {
    name: 'Word Counter',
    description: 'Count words and characters in your text.',
    icon: Type,
    category: 'Text Tools',
    color: 'bg-blue-100 text-blue-600 dark:bg-blue-500/10 dark:text-blue-400',
  },
  {
    name: 'EMI Calculator',
    description: 'Calculate monthly loan installments easily.',
    icon: Calculator,
    category: 'Calculators',
    color: 'bg-green-100 text-green-600 dark:bg-green-500/10 dark:text-green-400',
  },
  {
    name: 'QR Code Generator',
    description: 'Create QR codes for links and text.',
    icon: QrCode,
    category: 'Productivity',
    color: 'bg-pink-100 text-pink-600 dark:bg-pink-500/10 dark:text-pink-400',
  },
]

function Home() {
  const [search, setSearch] = useState('')

  const filteredTools = popularTools.filter((tool) =>
    tool.name.toLowerCase().includes(search.toLowerCase()) ||
    tool.category.toLowerCase().includes(search.toLowerCase()),
  )

  return (
    <main className="w-full overflow-x-clip">

      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-br from-indigo-50 via-white to-violet-100 px-4 py-14 dark:from-slate-950 dark:via-slate-950 dark:to-indigo-950/40 sm:px-6 sm:py-20 md:py-28">

        <div className="pointer-events-none absolute -left-32 top-10 h-72 w-72 rounded-full bg-indigo-300/20 blur-3xl" />
        <div className="pointer-events-none absolute -right-32 bottom-0 h-80 w-80 rounded-full bg-violet-400/20 blur-3xl" />

        <div className="relative mx-auto max-w-5xl text-center">

          <div className="mb-6 inline-flex max-w-full items-center justify-center gap-2 rounded-full border border-indigo-200 bg-white/80 px-3 py-2 text-xs font-medium text-indigo-700 shadow-sm dark:border-indigo-800 dark:bg-slate-900 dark:text-indigo-300 sm:mb-7 sm:px-4 sm:text-sm">
            <Zap size={15} className="shrink-0" />
            All your essential tools in one place
          </div>

          <h1 className="text-3xl font-extrabold leading-tight tracking-tight text-slate-900 dark:text-white min-[400px]:text-4xl sm:text-5xl md:text-6xl">
            Simple Tools.
            <span className="block bg-gradient-to-r from-indigo-600 to-violet-600 bg-clip-text text-transparent">
              Powerful Results.
            </span>
          </h1>

          <p className="mx-auto mt-5 max-w-2xl text-sm leading-7 text-slate-600 dark:text-slate-400 sm:mt-6 sm:text-lg">
            Make your everyday work easier with free online tools.
            Convert files, calculate numbers and get things done faster.
          </p>

          {/* Search */}
          <div className="mx-auto mt-8 flex w-full max-w-2xl flex-col gap-2 rounded-2xl border border-slate-200 bg-white p-2 shadow-xl shadow-indigo-100/50 focus-within:border-indigo-400 dark:border-slate-700 dark:bg-slate-900 dark:shadow-none sm:mt-10 sm:flex-row sm:items-center sm:gap-3">

            <div className="flex min-w-0 flex-1 items-center gap-3 px-2">
              <Search className="shrink-0 text-slate-400" size={21} />

              <input
                type="text"
                value={search}
                onChange={(event) => setSearch(event.target.value)}
                placeholder="Search for a tool..."
                className="min-w-0 w-full bg-transparent py-3 text-sm text-slate-800 outline-none placeholder:text-slate-400 dark:text-white sm:text-base"
              />
            </div>

            <Link
              to="/tools"
              className="flex w-full items-center justify-center rounded-xl bg-indigo-600 px-6 py-3 text-sm font-semibold text-white transition hover:bg-indigo-700 sm:w-auto"
            >
              Explore
            </Link>

          </div>

          {/* Benefits */}
          <div className="mt-6 flex flex-wrap items-center justify-center gap-x-5 gap-y-3 text-xs text-slate-500 dark:text-slate-400 sm:gap-x-6 sm:text-sm">

            <span className="flex items-center gap-2">
              <ShieldCheck size={16} className="text-green-500" />
              Easy to use
            </span>

            <span className="flex items-center gap-2">
              <Zap size={16} className="text-amber-500" />
              Fast processing
            </span>

            <span className="flex items-center gap-2">
              <Globe size={16} className="text-indigo-500" />
              Online tools
            </span>

          </div>
        </div>
      </section>

      {/* Categories */}
      <section className="px-4 py-14 sm:px-6 sm:py-20">

        <div className="mx-auto max-w-7xl">

          <div className="mb-8 flex flex-col items-start justify-between gap-4 sm:mb-10 sm:flex-row sm:items-end">

            <div>
              <p className="mb-2 text-xs font-semibold uppercase tracking-wider text-indigo-600 sm:text-sm">
                Explore Categories
              </p>

              <h2 className="text-2xl font-bold text-slate-900 dark:text-white sm:text-3xl">
                Find the right tool
              </h2>

              <p className="mt-2 text-sm text-slate-500 dark:text-slate-400 sm:text-base">
                Everything you need, organized in one place.
              </p>
            </div>

            <Link
              to="/tools"
              className="flex items-center gap-2 text-sm font-semibold text-indigo-600 transition hover:text-indigo-700 dark:text-indigo-400"
            >
              View all tools <ArrowRight size={18} />
            </Link>

          </div>

          <div className="grid grid-cols-1 gap-4 min-[420px]:grid-cols-2 lg:grid-cols-5 lg:gap-5">

            {categories.map((category) => {
              const Icon = category.icon

              return (
                <Link
                  to="/tools"
                  key={category.name}
                  className="group rounded-2xl border border-slate-200 bg-white p-5 transition duration-300 hover:-translate-y-1 hover:border-indigo-200 hover:shadow-xl hover:shadow-indigo-100/50 dark:border-slate-800 dark:bg-slate-900 dark:hover:border-indigo-800 dark:hover:shadow-none sm:p-6"
                >
                  <div className={`mb-4 flex h-11 w-11 items-center justify-center rounded-xl sm:mb-5 sm:h-12 sm:w-12 ${category.color}`}>
                    <Icon size={23} />
                  </div>

                  <h3 className="font-bold text-slate-900 dark:text-white">
                    {category.name}
                  </h3>

                  <p className="mt-2 text-sm leading-6 text-slate-500 dark:text-slate-400">
                    {category.description}
                  </p>

                  <p className="mt-4 text-xs font-semibold text-indigo-600 dark:text-indigo-400">
                    {category.count}
                  </p>
                </Link>
              )
            })}

          </div>
        </div>
      </section>

      {/* Popular Tools */}
      <section className="bg-slate-50 px-4 py-14 dark:bg-slate-900/50 sm:px-6 sm:py-20">

        <div className="mx-auto max-w-7xl">

          <div className="mb-8 text-center sm:mb-10">
            <p className="mb-2 text-xs font-semibold uppercase tracking-wider text-indigo-600 sm:text-sm">
              Popular Tools
            </p>

            <h2 className="text-2xl font-bold text-slate-900 dark:text-white sm:text-3xl">
              Tools people love
            </h2>

            <p className="mt-3 text-sm text-slate-500 dark:text-slate-400 sm:text-base">
              Get started with some of our most useful tools.
            </p>
          </div>

          {filteredTools.length > 0 ? (
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 lg:gap-5">

              {filteredTools.map((tool) => {
                const Icon = tool.icon

                return (
                  <Link
                    to="/tools"
                    key={tool.name}
                    className="group rounded-2xl border border-slate-200 bg-white p-5 transition duration-300 hover:-translate-y-1 hover:border-indigo-200 hover:shadow-xl hover:shadow-indigo-100/50 dark:border-slate-800 dark:bg-slate-900 dark:hover:border-indigo-800 dark:hover:shadow-none sm:p-6"
                  >
                    <div className="flex items-start justify-between">
                      <div className={`flex h-11 w-11 items-center justify-center rounded-xl sm:h-12 sm:w-12 ${tool.color}`}>
                        <Icon size={22} />
                      </div>

                      <ArrowRight
                        size={20}
                        className="text-slate-300 transition group-hover:translate-x-1 group-hover:text-indigo-600"
                      />
                    </div>

                    <h3 className="mt-5 font-bold text-slate-900 dark:text-white">
                      {tool.name}
                    </h3>

                    <p className="mt-2 text-sm leading-6 text-slate-500 dark:text-slate-400">
                      {tool.description}
                    </p>

                    <p className="mt-4 text-xs font-medium text-indigo-600 dark:text-indigo-400">
                      {tool.category}
                    </p>
                  </Link>
                )
              })}

            </div>
          ) : (
            <p className="py-10 text-center text-sm text-slate-500">
              No popular tools found. Try another search.
            </p>
          )}

          <div className="mt-8 text-center sm:mt-10">
            <Link
              to="/tools"
              className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-indigo-600 px-6 py-3.5 text-sm font-semibold text-white transition hover:bg-indigo-700 sm:w-auto sm:px-7"
            >
              Explore All Tools <ArrowRight size={18} />
            </Link>
          </div>

        </div>
      </section>

      {/* Why Toolora */}
      <section className="px-4 py-14 sm:px-6 sm:py-20">

        <div className="mx-auto max-w-7xl">

          <div className="mb-10 text-center sm:mb-12">
            <p className="mb-2 text-xs font-semibold uppercase tracking-wider text-indigo-600 sm:text-sm">
              Why Toolora?
            </p>

            <h2 className="text-2xl font-bold text-slate-900 dark:text-white sm:text-3xl">
              Everything made simple
            </h2>
          </div>

          <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 md:grid-cols-3 md:gap-8">

            <div className="text-center">
              <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-indigo-100 text-indigo-600 dark:bg-indigo-500/10 dark:text-indigo-400">
                <Zap size={27} />
              </div>

              <h3 className="mt-5 text-lg font-bold text-slate-900 dark:text-white">
                Fast & Simple
              </h3>

              <p className="mx-auto mt-2 max-w-xs text-sm leading-6 text-slate-500 dark:text-slate-400">
                Complete your everyday tasks with simple and easy-to-use tools.
              </p>
            </div>

            <div className="text-center">
              <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-green-100 text-green-600 dark:bg-green-500/10 dark:text-green-400">
                <ShieldCheck size={27} />
              </div>

              <h3 className="mt-5 text-lg font-bold text-slate-900 dark:text-white">
                Privacy Focused
              </h3>

              <p className="mx-auto mt-2 max-w-xs text-sm leading-6 text-slate-500 dark:text-slate-400">
                We aim to make your online tool experience safe and reliable.
              </p>
            </div>

            <div className="text-center sm:col-span-2 md:col-span-1">
              <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-violet-100 text-violet-600 dark:bg-violet-500/10 dark:text-violet-400">
                <Star size={27} />
              </div>

              <h3 className="mt-5 text-lg font-bold text-slate-900 dark:text-white">
                All in One Place
              </h3>

              <p className="mx-auto mt-2 max-w-xs text-sm leading-6 text-slate-500 dark:text-slate-400">
                Access useful tools for documents, images, text and calculations.
              </p>
            </div>

          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="px-4 pb-14 sm:px-6 sm:pb-20">

        <div className="mx-auto max-w-7xl overflow-hidden rounded-2xl bg-gradient-to-r from-indigo-600 to-violet-600 px-5 py-10 text-center shadow-xl shadow-indigo-200/40 dark:shadow-none sm:rounded-3xl sm:px-12 sm:py-14">

          <h2 className="text-2xl font-bold leading-tight text-white sm:text-3xl md:text-4xl">
            Ready to make your work easier?
          </h2>

          <p className="mx-auto mt-4 max-w-xl text-sm leading-7 text-indigo-100 sm:text-base">
            Explore our collection of useful online tools and get more done with Toolora.
          </p>

          <Link
            to="/tools"
            className="mt-7 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-white px-6 py-3.5 text-sm font-semibold text-indigo-700 transition hover:bg-indigo-50 sm:mt-8 sm:w-auto sm:px-7"
          >
            Explore All Tools <ArrowRight size={18} />
          </Link>

        </div>
      </section>

    </main>
  )
}

export default Home
