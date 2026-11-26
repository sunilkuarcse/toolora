
import { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import {
  Search,
  FileText,
  Image,
  Type,
  Calculator,
  QrCode,
  ArrowRight,
  FilePlus,
  Scissors,
  Minimize2,
  FileImage,
  RefreshCw,
  AlignLeft,
  Hash,
  Percent,
  IndianRupee,
  Cake,
  CalendarRange,
  Languages,
  Sparkles,
} from 'lucide-react'

const categories = [
  'All Tools',
  'PDF Tools',
  'Image Tools',
  'Text Tools',
  'Calculators',
  'Productivity',
]

const tools = [
  {
    name: 'Merge PDF',
    description: 'Combine multiple PDF files into one document.',
    category: 'PDF Tools',
    icon: FilePlus,
    color: 'bg-red-100 text-red-600 dark:bg-red-500/10 dark:text-red-400',
  },
  {
    name: 'Split PDF',
    description: 'Separate PDF pages into individual documents.',
    category: 'PDF Tools',
    icon: Scissors,
    color: 'bg-orange-100 text-orange-600 dark:bg-orange-500/10 dark:text-orange-400',
  },
  {
    name: 'Compress PDF',
    description: 'Reduce the size of your PDF files.',
    category: 'PDF Tools',
    icon: Minimize2,
    color: 'bg-pink-100 text-pink-600 dark:bg-pink-500/10 dark:text-pink-400',
  },
  {
    name: 'Word to PDF',
    description: 'Convert Word documents into PDF format.',
    category: 'PDF Tools',
    icon: FileText,
    color: 'bg-blue-100 text-blue-600 dark:bg-blue-500/10 dark:text-blue-400',
  },
  {
    name: 'PDF to Images',
    description: 'Convert PDF pages into image files.',
    category: 'PDF Tools',
    icon: FileImage,
    color: 'bg-purple-100 text-purple-600 dark:bg-purple-500/10 dark:text-purple-400',
  },
  {
    name: 'Image Compressor',
    description: 'Reduce image size while maintaining quality.',
    category: 'Image Tools',
    icon: Minimize2,
    color: 'bg-purple-100 text-purple-600 dark:bg-purple-500/10 dark:text-purple-400',
  },
  {
    name: 'Image Resizer',
    description: 'Resize images to your required dimensions.',
    category: 'Image Tools',
    icon: Image,
    color: 'bg-blue-100 text-blue-600 dark:bg-blue-500/10 dark:text-blue-400',
  },
  {
    name: 'JPG to PNG',
    description: 'Convert JPG images into PNG format.',
    category: 'Image Tools',
    icon: RefreshCw,
    color: 'bg-green-100 text-green-600 dark:bg-green-500/10 dark:text-green-400',
  },
  {
    name: 'PNG to JPG',
    description: 'Convert PNG images into JPG format.',
    category: 'Image Tools',
    icon: RefreshCw,
    color: 'bg-orange-100 text-orange-600 dark:bg-orange-500/10 dark:text-orange-400',
  },
  {
    name: 'Word Counter',
    description: 'Count words in your text instantly.',
    category: 'Text Tools',
    icon: AlignLeft,
    color: 'bg-blue-100 text-blue-600 dark:bg-blue-500/10 dark:text-blue-400',
  },
  {
    name: 'Character Counter',
    description: 'Count characters with and without spaces.',
    category: 'Text Tools',
    icon: Hash,
    color: 'bg-indigo-100 text-indigo-600 dark:bg-indigo-500/10 dark:text-indigo-400',
  },
  {
    name: 'Case Converter',
    description: 'Convert text into uppercase or lowercase.',
    category: 'Text Tools',
    icon: Languages,
    color: 'bg-violet-100 text-violet-600 dark:bg-violet-500/10 dark:text-violet-400',
  },
  {
    name: 'Remove Duplicate Lines',
    description: 'Remove repeated lines from your text.',
    category: 'Text Tools',
    icon: Type,
    color: 'bg-pink-100 text-pink-600 dark:bg-pink-500/10 dark:text-pink-400',
  },
  {
    name: 'Age Calculator',
    description: 'Calculate your age in years, months and days.',
    category: 'Calculators',
    icon: Cake,
    color: 'bg-purple-100 text-purple-600 dark:bg-purple-500/10 dark:text-purple-400',
  },
  {
    name: 'EMI Calculator',
    description: 'Calculate monthly loan installments.',
    category: 'Calculators',
    icon: Calculator,
    color: 'bg-green-100 text-green-600 dark:bg-green-500/10 dark:text-green-400',
  },
  {
    name: 'Percentage Calculator',
    description: 'Calculate percentages quickly and easily.',
    category: 'Calculators',
    icon: Percent,
    color: 'bg-orange-100 text-orange-600 dark:bg-orange-500/10 dark:text-orange-400',
  },
  {
    name: 'GST Calculator',
    description: 'Calculate GST amount and total price.',
    category: 'Calculators',
    icon: IndianRupee,
    color: 'bg-blue-100 text-blue-600 dark:bg-blue-500/10 dark:text-blue-400',
  },
  {
    name: 'Number to Words Converter',
    description: 'Convert numbers into words.',
    category: 'Productivity',
    icon: Languages,
    color: 'bg-indigo-100 text-indigo-600 dark:bg-indigo-500/10 dark:text-indigo-400',
  },
  {
    name: 'QR Code Generator',
    description: 'Generate QR codes for text and links.',
    category: 'Productivity',
    icon: QrCode,
    color: 'bg-pink-100 text-pink-600 dark:bg-pink-500/10 dark:text-pink-400',
  },
  {
    name: 'Date Calculator',
    description: 'Calculate the difference between two dates.',
    category: 'Productivity',
    icon: CalendarRange,
    color: 'bg-green-100 text-green-600 dark:bg-green-500/10 dark:text-green-400',
  },
]

function AllTools() {
  const [search, setSearch] = useState('')
  const [activeCategory, setActiveCategory] = useState('All Tools')

  const filteredTools = useMemo(() => {
    return tools.filter((tool) => {
      const matchesCategory =
        activeCategory === 'All Tools' ||
        tool.category === activeCategory

      const matchesSearch =
        tool.name.toLowerCase().includes(search.toLowerCase()) ||
        tool.description.toLowerCase().includes(search.toLowerCase()) ||
        tool.category.toLowerCase().includes(search.toLowerCase())

      return matchesCategory && matchesSearch
    })
  }, [search, activeCategory])

  return (
    <main className="min-h-screen bg-slate-50 px-4 py-10 sm:px-6 sm:py-12 lg:px-8 lg:py-14 dark:bg-slate-950">
      <div className="mx-auto max-w-7xl">

        {/* Page Heading */}
        <div className="text-center">
          <div className="mb-4 inline-flex items-center gap-2 rounded-full bg-indigo-100 px-3 py-2 text-xs font-semibold text-indigo-700 sm:px-4 sm:text-sm dark:bg-indigo-500/10 dark:text-indigo-300">
            <Sparkles size={16} />
            Toolora Collection
          </div>

          <h1 className="text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl md:text-5xl dark:text-white">
            All Online Tools
          </h1>

          <p className="mx-auto mt-4 max-w-2xl text-sm leading-6 text-slate-500 sm:text-base sm:leading-7 dark:text-slate-400">
            Discover useful tools for PDFs, images, text, calculations and everyday productivity.
          </p>
        </div>

        {/* Search Bar */}
        <div className="mx-auto mt-8 flex w-full max-w-2xl items-center gap-3 rounded-2xl border border-slate-200 bg-white px-3 py-2 shadow-sm focus-within:border-indigo-400 sm:mt-10 sm:px-4 dark:border-slate-700 dark:bg-slate-900">
          <Search size={20} className="shrink-0 text-slate-400" />

          <input
            type="text"
            value={search}
            onChange={(event) => setSearch(event.target.value)}
            placeholder="Search tools by name or category..."
            className="w-full min-w-0 bg-transparent py-3 text-sm text-slate-800 outline-none placeholder:text-slate-400 dark:text-white"
          />
        </div>

        {/* Category Filters */}
        <div className="mt-8 flex flex-wrap justify-center gap-2 sm:mt-10 sm:gap-3">
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => setActiveCategory(category)}
              className={`rounded-full px-3 py-2 text-xs font-semibold transition sm:px-5 sm:py-2.5 sm:text-sm ${
                activeCategory === category
                  ? 'bg-indigo-600 text-white shadow-md shadow-indigo-200 dark:shadow-none'
                  : 'border border-slate-200 bg-white text-slate-600 hover:border-indigo-300 hover:text-indigo-600 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300 dark:hover:text-indigo-400'
              }`}
            >
              {category}
            </button>
          ))}
        </div>

        {/* Results Heading */}
        <div className="mt-10 flex flex-wrap items-center justify-between gap-3 sm:mt-12">
          <div>
            <h2 className="text-lg font-bold text-slate-900 sm:text-xl dark:text-white">
              {activeCategory}
            </h2>
            <p className="mt-1 text-xs text-slate-500 sm:text-sm dark:text-slate-400">
              Find the perfect tool for your task.
            </p>
          </div>

          <span className="rounded-full bg-indigo-100 px-3 py-2 text-xs font-semibold text-indigo-700 sm:px-4 sm:text-sm dark:bg-indigo-500/10 dark:text-indigo-300">
            {filteredTools.length} Tools
          </span>
        </div>

        {/* Tools Grid */}
        {filteredTools.length > 0 ? (
          <div className="mt-5 grid grid-cols-1 gap-4 min-[420px]:grid-cols-2 sm:gap-5 lg:grid-cols-3 xl:grid-cols-4">
            {filteredTools.map((tool) => {
              const Icon = tool.icon

              return (
                <Link
                  to="/tools"
                  key={tool.name}
                  className="group min-w-0 rounded-2xl border border-slate-200 bg-white p-5 transition duration-300 hover:-translate-y-1 hover:border-indigo-300 hover:shadow-xl hover:shadow-indigo-100/50 sm:p-6 dark:border-slate-800 dark:bg-slate-900 dark:hover:border-indigo-700 dark:hover:shadow-none"
                >
                  <div className="flex items-start justify-between gap-3">
                    <div className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl sm:h-12 sm:w-12 ${tool.color}`}>
                      <Icon size={22} />
                    </div>

                    <ArrowRight
                      size={19}
                      className="shrink-0 text-slate-300 transition group-hover:translate-x-1 group-hover:text-indigo-600 dark:group-hover:text-indigo-400"
                    />
                  </div>

                  <h3 className="mt-4 break-words font-bold text-slate-900 sm:mt-5 dark:text-white">
                    {tool.name}
                  </h3>

                  <p className="mt-2 min-h-12 text-sm leading-6 text-slate-500 dark:text-slate-400">
                    {tool.description}
                  </p>

                  <div className="mt-5 border-t border-slate-100 pt-4 dark:border-slate-800">
                    <span className="text-xs font-semibold text-indigo-600 dark:text-indigo-400">
                      {tool.category}
                    </span>
                  </div>
                </Link>
              )
            })}
          </div>
        ) : (
          <div className="mt-8 rounded-2xl border border-dashed border-slate-300 bg-white px-5 py-12 text-center sm:mt-10 sm:py-16 dark:border-slate-700 dark:bg-slate-900">
            <Search size={35} className="mx-auto text-slate-400" />
            <h3 className="mt-4 text-lg font-bold text-slate-900 dark:text-white">
              No tools found
            </h3>
            <p className="mt-2 text-sm text-slate-500 dark:text-slate-400">
              Try another search or select a different category.
            </p>
            <button
              onClick={() => {
                setSearch('')
                setActiveCategory('All Tools')
              }}
              className="mt-5 rounded-xl bg-indigo-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-indigo-700"
            >
              Clear Filters
            </button>
          </div>
        )}

        {/* Bottom CTA */}
        <div className="mt-12 rounded-2xl bg-gradient-to-r from-indigo-600 to-violet-600 px-5 py-9 text-center sm:mt-16 sm:rounded-3xl sm:px-8 sm:py-12">
          <h2 className="text-xl font-bold text-white sm:text-2xl md:text-3xl">
            More productivity, less effort.
          </h2>
          <p className="mx-auto mt-3 max-w-xl text-sm leading-6 text-indigo-100">
            Explore Toolora and make your everyday digital tasks easier.
          </p>
          <Link
            to="/"
            className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-white px-6 py-3 text-sm font-semibold text-indigo-700 transition hover:bg-indigo-50 sm:w-auto sm:text-base"
          >
            Back to Home <ArrowRight size={18} />
          </Link>
        </div>

      </div>
    </main>
  )
}

export default AllTools
