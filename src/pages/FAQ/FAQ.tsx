
import { useState } from 'react'
import { Link } from 'react-router-dom'
import { ChevronDown, Search, MessageCircle } from 'lucide-react'

const faqData = [
  {
    category: 'General',
    questions: [
      {
        q: 'What is Toolora?',
        a: 'Toolora is an online platform that brings essential PDF, image, text, calculator, and productivity tools together in one place.',
      },
      {
        q: 'Is Toolora free to use?',
        a: 'Yes. Toolora offers a free plan with daily usage limits. Premium plans will provide higher usage limits and additional benefits.',
      },
      {
        q: 'Do I need to create an account?',
        a: 'You can use supported tools as a guest. Creating an account gives you access to a higher daily usage limit.',
      },
    ],
  },
  {
    category: 'Tools & Usage',
    questions: [
      {
        q: 'What types of tools are available?',
        a: 'Toolora includes PDF tools, image tools, text tools, calculators, and productivity tools.',
      },
      {
        q: 'Can I use Toolora on mobile?',
        a: 'Toolora is designed to work across desktop, tablet, and mobile screen sizes.',
      },
      {
        q: 'Are the tools easy to use?',
        a: 'Yes. Our goal is to provide simple interfaces so you can complete common tasks with fewer steps.',
      },
    ],
  },
  {
    category: 'Account & Plans',
    questions: [
      {
        q: 'What are the Free plan usage limits?',
        a: 'Guests can use eligible tools up to 3 times per day. Registered Free users can use eligible tools up to 5 times per day.',
      },
      {
        q: 'What does Premium include?',
        a: 'The planned Premium subscription includes up to 200 tool uses per month. Additional benefits may be introduced as the platform develops.',
      },
      {
        q: 'How much does Premium cost?',
        a: 'The planned pricing is ₹49 per month or ₹499 per year.',
      },
    ],
  },
  {
    category: 'Privacy & Security',
    questions: [
      {
        q: 'Is my uploaded data safe?',
        a: 'Toolora aims to handle uploaded files responsibly. Please review the Privacy Policy for details about data handling as those systems are implemented.',
      },
      {
        q: 'Are uploaded files stored permanently?',
        a: 'File storage and deletion behaviour will depend on the tool and its processing workflow. We will explain these details in the Privacy Policy.',
      },
    ],
  },
]

function FAQ() {
  const [activeCategory, setActiveCategory] = useState('All')
  const [search, setSearch] = useState('')
  const [openQuestion, setOpenQuestion] = useState<string | null>(null)

  const categories = ['All', ...faqData.map((item) => item.category)]

  const filteredData = faqData
    .filter(
      (group) =>
        activeCategory === 'All' || group.category === activeCategory,
    )
    .map((group) => ({
      ...group,
      questions: group.questions.filter(
        (item) =>
          item.q.toLowerCase().includes(search.toLowerCase()) ||
          item.a.toLowerCase().includes(search.toLowerCase()),
      ),
    }))
    .filter((group) => group.questions.length > 0)

  return (
    <main className="min-h-screen overflow-hidden bg-slate-50 dark:bg-slate-950">

      {/* Hero */}
      <section className="px-4 pb-10 pt-14 text-center sm:px-6 sm:pb-14 sm:pt-20">
        <span className="inline-flex rounded-full bg-indigo-100 px-3 py-2 text-xs font-semibold text-indigo-700 dark:bg-indigo-500/10 dark:text-indigo-300 sm:px-4 sm:text-sm">
          Help Center
        </span>

        <h1 className="mx-auto mt-5 max-w-3xl text-3xl font-bold leading-tight tracking-tight text-slate-900 dark:text-white min-[420px]:text-4xl sm:mt-6 sm:text-5xl">
          Frequently Asked Questions
        </h1>

        <p className="mx-auto mt-4 max-w-2xl text-sm leading-7 text-slate-600 dark:text-slate-400 sm:mt-5 sm:text-lg sm:leading-8">
          Find answers to common questions about Toolora, our tools,
          accounts, and plans.
        </p>

        {/* Search */}
        <div className="relative mx-auto mt-7 max-w-xl sm:mt-9">
          <Search
            className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400 sm:left-4"
            size={20}
          />

          <input
            type="search"
            value={search}
            onChange={(e) => {
              setSearch(e.target.value)
              setOpenQuestion(null)
            }}
            placeholder="Search your question..."
            className="w-full min-w-0 rounded-xl border border-slate-200 bg-white py-3.5 pl-11 pr-4 text-sm text-slate-900 shadow-sm outline-none transition focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/20 dark:border-slate-800 dark:bg-slate-900 dark:text-white sm:rounded-2xl sm:py-4 sm:pl-12"
          />
        </div>
      </section>

      {/* FAQ Content */}
      <section className="mx-auto max-w-4xl px-4 pb-16 sm:px-6 sm:pb-24">

        {/* Categories */}
        <div className="mb-7 flex flex-wrap justify-center gap-2 sm:mb-9">
          {categories.map((category) => (
            <button
              key={category}
              type="button"
              onClick={() => {
                setActiveCategory(category)
                setOpenQuestion(null)
              }}
              className={`rounded-full px-3.5 py-2 text-xs font-medium transition sm:px-5 sm:py-2.5 sm:text-sm ${
                activeCategory === category
                  ? 'bg-indigo-600 text-white'
                  : 'border border-slate-200 bg-white text-slate-600 hover:border-indigo-300 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-300'
              }`}
            >
              {category}
            </button>
          ))}
        </div>

        {/* Questions */}
        {filteredData.length > 0 ? (
          <div className="space-y-7 sm:space-y-8">
            {filteredData.map((group) => (
              <div key={group.category}>

                <h2 className="mb-3 text-lg font-bold text-slate-900 dark:text-white sm:mb-4 sm:text-xl">
                  {group.category}
                </h2>

                <div className="space-y-3">
                  {group.questions.map((item) => {
                    const isOpen = openQuestion === item.q

                    return (
                      <div
                        key={item.q}
                        className="min-w-0 overflow-hidden rounded-xl border border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-900"
                      >
                        <button
                          type="button"
                          onClick={() =>
                            setOpenQuestion(isOpen ? null : item.q)
                          }
                          aria-expanded={isOpen}
                          className="flex w-full min-w-0 items-center justify-between gap-3 p-4 text-left transition hover:bg-slate-50 dark:hover:bg-slate-800/50 sm:gap-4 sm:p-5"
                        >
                          <span className="min-w-0 break-words text-sm font-semibold leading-6 text-slate-800 dark:text-slate-100 sm:text-base">
                            {item.q}
                          </span>

                          <ChevronDown
                            size={19}
                            className={`shrink-0 text-slate-500 transition-transform ${
                              isOpen ? 'rotate-180' : ''
                            }`}
                          />
                        </button>

                        {isOpen && (
                          <div className="border-t border-slate-100 px-4 py-4 text-sm leading-7 text-slate-600 dark:border-slate-800 dark:text-slate-400 sm:px-5">
                            {item.a}
                          </div>
                        )}
                      </div>
                    )
                  })}
                </div>

              </div>
            ))}
          </div>
        ) : (
          <div className="rounded-2xl border border-slate-200 bg-white px-5 py-10 text-center dark:border-slate-800 dark:bg-slate-900 sm:px-6 sm:py-12">
            <Search className="mx-auto mb-4 text-slate-400" size={32} />

            <h3 className="text-lg font-bold text-slate-900 dark:text-white">
              No questions found
            </h3>

            <p className="mt-2 text-sm leading-6 text-slate-500 dark:text-slate-400">
              Try another search term or select a different category.
            </p>

            <button
              type="button"
              onClick={() => {
                setSearch('')
                setActiveCategory('All')
                setOpenQuestion(null)
              }}
              className="mt-5 text-sm font-semibold text-indigo-600 dark:text-indigo-400"
            >
              Clear filters
            </button>
          </div>
        )}

        {/* Contact CTA */}
        <div className="mt-12 rounded-2xl bg-indigo-600 px-5 py-8 text-center text-white sm:mt-16 sm:px-7 sm:py-10">
          <MessageCircle className="mx-auto mb-4" size={30} />

          <h2 className="text-xl font-bold sm:text-2xl">
            Still have questions?
          </h2>

          <p className="mx-auto mt-3 max-w-lg text-sm leading-6 text-indigo-100">
            Can't find what you're looking for? Get in touch with us.
          </p>

          <Link
            to="/contact"
            className="mt-6 inline-flex w-full items-center justify-center rounded-xl bg-white px-6 py-3 text-sm font-semibold text-indigo-700 transition hover:bg-indigo-50 sm:w-auto sm:text-base"
          >
            Contact Us
          </Link>
        </div>

      </section>
    </main>
  )
}

export default FAQ
