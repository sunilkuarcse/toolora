
import { useState, type FormEvent } from 'react'
import { Link } from 'react-router-dom'
import { Mail, MessageCircle, HelpCircle, Send, ArrowRight } from 'lucide-react'

function Contact() {
  const [submitted, setSubmitted] = useState(false)

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault()
    setSubmitted(true)
  }

  return (
    <main className="min-h-screen overflow-hidden bg-slate-50 dark:bg-slate-950">

      {/* Hero */}
      <section className="px-4 pb-12 pt-14 text-center sm:px-6 sm:pb-16 sm:pt-20">
        <span className="inline-flex rounded-full bg-indigo-100 px-3 py-2 text-xs font-semibold text-indigo-700 dark:bg-indigo-500/10 dark:text-indigo-300 sm:px-4 sm:text-sm">
          Contact Toolora
        </span>

        <h1 className="mx-auto mt-5 max-w-3xl text-3xl font-bold leading-tight tracking-tight text-slate-900 dark:text-white min-[420px]:text-4xl sm:mt-6 sm:text-5xl">
          We'd love to hear from you
        </h1>

        <p className="mx-auto mt-4 max-w-2xl text-sm leading-7 text-slate-600 dark:text-slate-400 sm:mt-5 sm:text-lg sm:leading-8">
          Have a question, suggestion, or feedback? Send us a message.
          We're always looking for ways to improve Toolora.
        </p>
      </section>

      {/* Contact Content */}
      <section className="mx-auto grid max-w-6xl gap-6 px-4 pb-16 sm:gap-8 sm:px-6 sm:pb-20 lg:grid-cols-5 lg:gap-10">

        {/* Contact Information */}
        <div className="grid content-start gap-4 sm:gap-5 lg:col-span-2">

          <div className="min-w-0 rounded-2xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900 sm:p-6">
            <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-xl bg-indigo-100 text-indigo-600 dark:bg-indigo-500/10 dark:text-indigo-400 sm:h-12 sm:w-12">
              <Mail size={23} />
            </div>

            <h2 className="text-base font-bold text-slate-900 dark:text-white sm:text-lg">
              General Enquiries
            </h2>

            <p className="mt-2 text-sm leading-6 text-slate-600 dark:text-slate-400">
              Questions about Toolora, our tools, or how the platform works?
              Send us a message using the contact form.
            </p>
          </div>

          <div className="min-w-0 rounded-2xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900 sm:p-6">
            <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-xl bg-cyan-100 text-cyan-600 dark:bg-cyan-500/10 dark:text-cyan-400 sm:h-12 sm:w-12">
              <MessageCircle size={23} />
            </div>

            <h2 className="text-base font-bold text-slate-900 dark:text-white sm:text-lg">
              Feedback & Suggestions
            </h2>

            <p className="mt-2 text-sm leading-6 text-slate-600 dark:text-slate-400">
              Tell us what you like, what needs improvement, or which tools
              you'd like us to add.
            </p>
          </div>

          <div className="min-w-0 rounded-2xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900 sm:p-6">
            <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-xl bg-violet-100 text-violet-600 dark:bg-violet-500/10 dark:text-violet-400 sm:h-12 sm:w-12">
              <HelpCircle size={23} />
            </div>

            <h2 className="text-base font-bold text-slate-900 dark:text-white sm:text-lg">
              Need Help?
            </h2>

            <p className="mt-2 text-sm leading-6 text-slate-600 dark:text-slate-400">
              You may find the answer to your question on our FAQ page.
            </p>

            <Link
              to="/faq"
              className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-indigo-600 transition hover:text-indigo-700 dark:text-indigo-400"
            >
              Visit FAQs <ArrowRight size={16} />
            </Link>
          </div>

        </div>

        {/* Contact Form */}
        <div className="min-w-0 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm dark:border-slate-800 dark:bg-slate-900 sm:p-7 md:p-9 lg:col-span-3">

          <h2 className="text-xl font-bold text-slate-900 dark:text-white sm:text-2xl">
            Send us a message
          </h2>

          <p className="mt-2 text-sm text-slate-600 dark:text-slate-400">
            Fill in the details below.
          </p>

          {submitted ? (
            <div className="mt-6 rounded-xl border border-green-200 bg-green-50 p-5 dark:border-green-900 dark:bg-green-950/30 sm:mt-8 sm:p-6">
              <h3 className="font-semibold text-green-800 dark:text-green-300">
                Form submitted successfully!
              </h3>

              <p className="mt-2 text-sm leading-6 text-green-700 dark:text-green-400">
                This is a frontend demo. Your message has not been sent yet.
                Backend integration will be added later.
              </p>

              <button
                type="button"
                onClick={() => setSubmitted(false)}
                className="mt-4 text-sm font-semibold text-green-800 underline dark:text-green-300"
              >
                Send another message
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="mt-6 space-y-5 sm:mt-8">

              {/* Name and Email */}
              <div className="grid min-w-0 gap-5 sm:grid-cols-2">

                <div className="min-w-0">
                  <label
                    htmlFor="name"
                    className="mb-2 block text-sm font-medium text-slate-700 dark:text-slate-300"
                  >
                    Full Name
                  </label>

                  <input
                    id="name"
                    name="name"
                    type="text"
                    required
                    placeholder="Your name"
                    className="w-full min-w-0 rounded-xl border border-slate-300 bg-white px-4 py-3 text-sm text-slate-900 outline-none transition focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/20 dark:border-slate-700 dark:bg-slate-950 dark:text-white"
                  />
                </div>

                <div className="min-w-0">
                  <label
                    htmlFor="email"
                    className="mb-2 block text-sm font-medium text-slate-700 dark:text-slate-300"
                  >
                    Email Address
                  </label>

                  <input
                    id="email"
                    name="email"
                    type="email"
                    required
                    placeholder="you@example.com"
                    className="w-full min-w-0 rounded-xl border border-slate-300 bg-white px-4 py-3 text-sm text-slate-900 outline-none transition focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/20 dark:border-slate-700 dark:bg-slate-950 dark:text-white"
                  />
                </div>

              </div>

              {/* Subject */}
              <div>
                <label
                  htmlFor="subject"
                  className="mb-2 block text-sm font-medium text-slate-700 dark:text-slate-300"
                >
                  Subject
                </label>

                <input
                  id="subject"
                  name="subject"
                  type="text"
                  required
                  placeholder="What is your message about?"
                  className="w-full min-w-0 rounded-xl border border-slate-300 bg-white px-4 py-3 text-sm text-slate-900 outline-none transition focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/20 dark:border-slate-700 dark:bg-slate-950 dark:text-white"
                />
              </div>

              {/* Message */}
              <div>
                <label
                  htmlFor="message"
                  className="mb-2 block text-sm font-medium text-slate-700 dark:text-slate-300"
                >
                  Message
                </label>

                <textarea
                  id="message"
                  name="message"
                  required
                  rows={5}
                  placeholder="Write your message here..."
                  className="w-full min-w-0 resize-y rounded-xl border border-slate-300 bg-white px-4 py-3 text-sm text-slate-900 outline-none transition focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/20 dark:border-slate-700 dark:bg-slate-950 dark:text-white sm:rows-6"
                />
              </div>

              {/* Submit */}
              <button
                type="submit"
                className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-indigo-600 px-6 py-3.5 text-sm font-semibold text-white transition hover:bg-indigo-700 sm:w-auto sm:text-base"
              >
                Send Message <Send size={17} />
              </button>

              <p className="text-xs leading-5 text-slate-500 dark:text-slate-400">
                Contact form delivery will be enabled after backend integration.
              </p>

            </form>
          )}

        </div>
      </section>
    </main>
  )
}

export default Contact
