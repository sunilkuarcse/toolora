
import { useState } from 'react'
import { Link } from 'react-router-dom'
import {
  Check,
  X,
  Zap,
  ShieldCheck,
  Crown,
  Sparkles,
  ArrowRight,
  HelpCircle,
} from 'lucide-react'

const plans = [
  {
    name: 'Free',
    description: 'Essential tools for everyday tasks.',
    monthlyPrice: 0,
    yearlyPrice: 0,
    features: [
      'Access to all available tools',
      '5 tool uses per day (registered)',
      'Standard processing',
      'Basic file support',
      'Ads supported',
    ],
    popular: false,
  },
  {
    name: 'Premium',
    description: 'More power for your productivity.',
    monthlyPrice: 49,
    yearlyPrice: 499,
    features: [
      'Access to all available tools',
      'Up to 200 tool uses per month',
      'Priority processing',
      'No advertisements',
      'Premium user experience',
      'Priority support',
    ],
    popular: true,
  },
]

const comparison = [
  { feature: 'Access to all tools', free: true, premium: true },
  { feature: 'Registered usage limit', free: '5 per day', premium: '200 per month' },
  { feature: 'Standard processing', free: true, premium: true },
  { feature: 'Priority processing', free: false, premium: true },
  { feature: 'Ad-free experience', free: false, premium: true },
  { feature: 'Priority support', free: false, premium: true },
]

const faqs = [
  {
    question: 'Can I use Toolora for free?',
    answer:
      'Yes. Toolora offers a free plan with access to its available tools and usage limits.',
  },
  {
    question: 'What is included in Premium?',
    answer:
      'Premium includes up to 200 tool uses per month, an ad-free experience, priority processing and priority support.',
  },
  {
    question: 'Can I switch from monthly to yearly?',
    answer:
      'Yes. You can choose the monthly or yearly plan according to your preference.',
  },
  {
    question: 'Do I need an account to use Toolora?',
    answer:
      'Some tools can be used as a guest. Creating a free account gives you a higher daily usage allowance.',
  },
]

function Pricing() {
  const [billing, setBilling] = useState<'monthly' | 'yearly'>('monthly')
  const [openFaq, setOpenFaq] = useState<number | null>(0)

  return (
    <main className="min-h-screen overflow-hidden bg-slate-50 px-4 py-10 sm:px-6 sm:py-14 lg:px-8 lg:py-16 dark:bg-slate-950">

      {/* Hero */}
      <section className="mx-auto max-w-4xl text-center">
        <div className="mb-5 inline-flex items-center gap-2 rounded-full bg-indigo-100 px-3 py-2 text-xs font-semibold text-indigo-700 sm:px-4 sm:text-sm dark:bg-indigo-500/10 dark:text-indigo-300">
          <Sparkles size={16} />
          Simple & Transparent Pricing
        </div>

        <h1 className="text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl md:text-5xl dark:text-white">
          Choose the plan that
          <span className="block text-indigo-600 dark:text-indigo-400">
            works for you.
          </span>
        </h1>

        <p className="mx-auto mt-4 max-w-2xl text-sm leading-6 text-slate-500 sm:mt-5 sm:text-base sm:leading-7 dark:text-slate-400">
          Start with free tools or upgrade to Premium for more productivity
          and a better experience.
        </p>

        {/* Billing Toggle */}
        <div className="mt-7 inline-flex max-w-full items-center gap-1 rounded-xl border border-slate-200 bg-white p-1 sm:mt-9 sm:gap-2 sm:p-1.5 dark:border-slate-700 dark:bg-slate-900">
          <button
            onClick={() => setBilling('monthly')}
            className={`rounded-lg px-4 py-2.5 text-xs font-semibold transition sm:px-5 sm:text-sm ${
              billing === 'monthly'
                ? 'bg-indigo-600 text-white'
                : 'text-slate-600 hover:text-indigo-600 dark:text-slate-300'
            }`}
          >
            Monthly
          </button>

          <button
            onClick={() => setBilling('yearly')}
            className={`flex items-center gap-1.5 rounded-lg px-4 py-2.5 text-xs font-semibold transition sm:gap-2 sm:px-5 sm:text-sm ${
              billing === 'yearly'
                ? 'bg-indigo-600 text-white'
                : 'text-slate-600 hover:text-indigo-600 dark:text-slate-300'
            }`}
          >
            Yearly
            <span className="rounded-full bg-green-100 px-2 py-1 text-[10px] text-green-700 sm:text-xs dark:bg-green-500/10 dark:text-green-400">
              Save 15%
            </span>
          </button>
        </div>
      </section>

      {/* Pricing Cards */}
      <section className="mx-auto mt-10 grid max-w-5xl grid-cols-1 gap-6 sm:mt-14 sm:gap-7 md:grid-cols-2">
        {plans.map((plan) => {
          const price =
            billing === 'monthly' ? plan.monthlyPrice : plan.yearlyPrice

          return (
            <div
              key={plan.name}
              className={`relative min-w-0 rounded-2xl border p-5 sm:rounded-3xl sm:p-7 lg:p-8 ${
                plan.popular
                  ? 'border-indigo-500 bg-white shadow-xl shadow-indigo-100/60 dark:border-indigo-500 dark:bg-slate-900 dark:shadow-none'
                  : 'border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-900'
              }`}
            >
              {plan.popular && (
                <div className="absolute -top-3 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-full bg-indigo-600 px-4 py-1.5 text-[10px] font-bold text-white shadow-lg sm:-top-4 sm:px-5 sm:py-2 sm:text-xs">
                  MOST POPULAR
                </div>
              )}

              <div className="flex items-center gap-3">
                <div
                  className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl sm:h-12 sm:w-12 ${
                    plan.popular
                      ? 'bg-indigo-100 text-indigo-600 dark:bg-indigo-500/10 dark:text-indigo-400'
                      : 'bg-slate-100 text-slate-600 dark:bg-slate-800 dark:text-slate-300'
                  }`}
                >
                  {plan.popular ? <Crown size={23} /> : <Zap size={23} />}
                </div>

                <div className="min-w-0">
                  <h2 className="text-lg font-bold text-slate-900 sm:text-xl dark:text-white">
                    {plan.name}
                  </h2>
                  <p className="mt-1 text-xs leading-5 text-slate-500 sm:text-sm dark:text-slate-400">
                    {plan.description}
                  </p>
                </div>
              </div>

              <div className="mt-7 flex flex-wrap items-end gap-2 sm:mt-8">
                <span className="text-4xl font-extrabold tracking-tight text-slate-900 sm:text-5xl dark:text-white">
                  ₹{price}
                </span>
                <span className="pb-1.5 text-xs text-slate-500 sm:pb-2 sm:text-sm dark:text-slate-400">
                  / {price === 0 ? 'forever' : billing === 'monthly' ? 'month' : 'year'}
                </span>
              </div>

              {plan.popular && billing === 'yearly' && (
                <p className="mt-2 text-xs font-medium text-green-600 sm:text-sm dark:text-green-400">
                  Just ₹41.58 per month, billed yearly.
                </p>
              )}

              <div className="my-6 border-t border-slate-100 sm:my-8 dark:border-slate-800" />

              <p className="mb-5 text-sm font-bold text-slate-800 dark:text-slate-200">
                What's included:
              </p>

              <ul className="space-y-3 sm:space-y-4">
                {plan.features.map((feature) => (
                  <li
                    key={feature}
                    className="flex items-start gap-3 text-xs leading-5 text-slate-600 sm:text-sm sm:leading-6 dark:text-slate-300"
                  >
                    <Check
                      size={18}
                      className="mt-0.5 shrink-0 text-green-500"
                    />
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>

              <Link
                to="/contact"
                className={`mt-8 flex w-full items-center justify-center gap-2 rounded-xl px-4 py-3 text-sm font-bold transition sm:mt-9 sm:px-5 sm:py-3.5 ${
                  plan.popular
                    ? 'bg-indigo-600 text-white hover:bg-indigo-700'
                    : 'border border-slate-300 text-slate-700 hover:border-indigo-400 hover:text-indigo-600 dark:border-slate-700 dark:text-slate-200 dark:hover:text-indigo-400'
                }`}
              >
                {plan.popular ? 'Get Premium' : 'Get Started Free'}
                <ArrowRight size={18} />
              </Link>
            </div>
          )
        })}
      </section>

      {/* Plan Comparison */}
      <section className="mx-auto mt-16 max-w-5xl sm:mt-24">
        <div className="mb-7 text-center sm:mb-10">
          <h2 className="text-2xl font-bold text-slate-900 sm:text-3xl dark:text-white">
            Compare our plans
          </h2>
          <p className="mt-3 text-sm text-slate-500 sm:text-base dark:text-slate-400">
            Understand what's included in each plan.
          </p>
        </div>

        <div className="overflow-x-auto rounded-2xl border border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-900">
          <div className="min-w-[420px]">
            <div className="grid grid-cols-[1.5fr_0.75fr_0.75fr] border-b border-slate-200 bg-slate-100 p-3 text-xs font-bold sm:p-4 sm:text-sm dark:border-slate-800 dark:bg-slate-800">
              <div className="text-slate-700 dark:text-slate-200">Features</div>
              <div className="text-center text-slate-700 dark:text-slate-200">Free</div>
              <div className="text-center text-indigo-600 dark:text-indigo-400">Premium</div>
            </div>

            {comparison.map((item) => (
              <div
                key={item.feature}
                className="grid grid-cols-[1.5fr_0.75fr_0.75fr] items-center border-b border-slate-100 p-3 last:border-0 sm:p-4 dark:border-slate-800"
              >
                <span className="pr-2 text-xs font-medium leading-5 text-slate-700 sm:text-sm dark:text-slate-300">
                  {item.feature}
                </span>

                {[item.free, item.premium].map((value, index) => (
                  <div key={index} className="flex justify-center">
                    {value === true ? (
                      <Check size={19} className="text-green-500" />
                    ) : value === false ? (
                      <X size={19} className="text-slate-400" />
                    ) : (
                      <span className="text-center text-[11px] font-semibold text-slate-600 sm:text-sm dark:text-slate-300">
                        {value}
                      </span>
                    )}
                  </div>
                ))}
              </div>
            ))}
          </div>
        </div>
        <p className="mt-2 text-center text-xs text-slate-400 sm:hidden">
          Swipe horizontally to view the full comparison.
        </p>
      </section>

      {/* Trust Section */}
      <section className="mx-auto mt-12 grid max-w-5xl grid-cols-1 gap-5 rounded-2xl border border-slate-200 bg-white p-5 sm:mt-16 sm:grid-cols-3 sm:gap-6 sm:p-7 dark:border-slate-800 dark:bg-slate-900">
        <div className="flex items-center justify-center gap-3">
          <ShieldCheck className="shrink-0 text-green-500" size={23} />
          <span className="text-sm font-semibold text-slate-700 dark:text-slate-200">
            Transparent pricing
          </span>
        </div>

        <div className="flex items-center justify-center gap-3">
          <Zap className="shrink-0 text-indigo-500" size={23} />
          <span className="text-sm font-semibold text-slate-700 dark:text-slate-200">
            Easy to get started
          </span>
        </div>

        <div className="flex items-center justify-center gap-3">
          <HelpCircle className="shrink-0 text-violet-500" size={23} />
          <span className="text-sm font-semibold text-slate-700 dark:text-slate-200">
            Support when you need it
          </span>
        </div>
      </section>

      {/* FAQ */}
      <section className="mx-auto mt-16 max-w-3xl sm:mt-24">
        <div className="mb-7 text-center sm:mb-10">
          <h2 className="text-2xl font-bold text-slate-900 sm:text-3xl dark:text-white">
            Frequently asked questions
          </h2>
          <p className="mt-3 text-sm text-slate-500 sm:text-base dark:text-slate-400">
            Everything you need to know about Toolora pricing.
          </p>
        </div>

        <div className="space-y-3">
          {faqs.map((faq, index) => (
            <div
              key={faq.question}
              className="overflow-hidden rounded-2xl border border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-900"
            >
              <button
                onClick={() =>
                  setOpenFaq(openFaq === index ? null : index)
                }
                className="flex w-full items-center justify-between gap-3 p-4 text-left sm:gap-4 sm:p-5"
              >
                <span className="text-sm font-semibold leading-6 text-slate-800 sm:text-base dark:text-white">
                  {faq.question}
                </span>
                <span className="shrink-0 text-xl text-indigo-600">
                  {openFaq === index ? '−' : '+'}
                </span>
              </button>

              {openFaq === index && (
                <div className="border-t border-slate-100 px-4 py-4 text-xs leading-6 text-slate-500 sm:px-5 sm:text-sm sm:leading-7 dark:border-slate-800 dark:text-slate-400">
                  {faq.answer}
                </div>
              )}
            </div>
          ))}
        </div>
      </section>

      {/* Bottom CTA */}
      <section className="mx-auto mt-14 max-w-5xl rounded-2xl bg-gradient-to-r from-indigo-600 to-violet-600 px-5 py-9 text-center sm:mt-20 sm:rounded-3xl sm:px-8 sm:py-12">
        <h2 className="text-2xl font-bold text-white sm:text-3xl">
          Start with Toolora today.
        </h2>
        <p className="mx-auto mt-3 max-w-xl text-sm leading-6 text-indigo-100 sm:mt-4 sm:text-base">
          Explore useful tools and make everyday tasks easier.
        </p>
        <Link
          to="/tools"
          className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-white px-6 py-3.5 text-sm font-bold text-indigo-700 hover:bg-indigo-50 sm:mt-7 sm:w-auto sm:px-7"
        >
          Explore Tools <ArrowRight size={18} />
        </Link>
      </section>

    </main>
  )
}

export default Pricing
