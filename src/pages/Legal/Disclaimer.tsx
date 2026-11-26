
import { Link } from 'react-router-dom'
import { AlertCircle, ArrowLeft } from 'lucide-react'

function Disclaimer() {
  const lastUpdated = 'November 2026'

  return (
    <main className="min-h-screen overflow-hidden bg-slate-50 px-4 py-10 sm:px-6 sm:py-14 md:py-16 dark:bg-slate-950">
      <div className="mx-auto w-full max-w-4xl min-w-0">
        <Link
          to="/"
          className="mb-6 inline-flex items-center gap-2 text-sm font-medium text-indigo-600 transition-colors hover:text-indigo-700 sm:mb-8 dark:text-indigo-400"
        >
          <ArrowLeft size={17} />
          Back to Home
        </Link>

        <div className="mb-8 sm:mb-10">
          <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-indigo-100 text-indigo-600 sm:mb-5 sm:h-14 sm:w-14 sm:rounded-2xl dark:bg-indigo-500/10 dark:text-indigo-400">
            <AlertCircle size={26} />
          </div>

          <h1 className="break-words text-3xl font-bold leading-tight text-slate-900 sm:text-4xl dark:text-white">
            Disclaimer
          </h1>

          <p className="mt-3 text-xs text-slate-500 sm:text-sm dark:text-slate-400">
            Last updated: {lastUpdated}
          </p>

          <p className="mt-4 text-sm leading-7 text-slate-600 sm:mt-5 sm:text-base dark:text-slate-400">
            This Disclaimer explains important limitations regarding the
            information, calculations, and results provided through Toolora.
            Please read it before relying on any output from our tools.
          </p>
        </div>

        <div className="min-w-0 space-y-7 rounded-xl border border-slate-200 bg-white p-5 sm:space-y-8 sm:rounded-2xl sm:p-7 md:p-10 dark:border-slate-800 dark:bg-slate-900">
          <section className="min-w-0">
            <h2 className="break-words text-lg font-bold text-slate-900 sm:text-xl dark:text-white">
              1. General Information
            </h2>
            <p className="mt-3 text-sm leading-7 text-slate-600 sm:text-base dark:text-slate-400">
              Toolora provides online tools intended to help users perform
              common digital tasks. The information and results provided
              through the platform are for general informational and
              productivity purposes.
            </p>
          </section>

          <section className="min-w-0">
            <h2 className="break-words text-lg font-bold text-slate-900 sm:text-xl dark:text-white">
              2. Accuracy of Results
            </h2>
            <p className="mt-3 text-sm leading-7 text-slate-600 sm:text-base dark:text-slate-400">
              We aim to make our tools accurate and useful. However, results
              may contain errors due to input data, file formats, technical
              limitations, or other factors. Always review important results
              before using or sharing them.
            </p>
          </section>

          <section className="min-w-0">
            <h2 className="break-words text-lg font-bold text-slate-900 sm:text-xl dark:text-white">
              3. Calculator Tools
            </h2>
            <p className="mt-3 text-sm leading-7 text-slate-600 sm:text-base dark:text-slate-400">
              Calculators such as EMI, GST, percentage, age, and date
              calculators provide estimates based on the information entered.
              Actual financial amounts, tax obligations, and other outcomes
              may differ depending on applicable rules and circumstances.
            </p>
          </section>

          <section className="min-w-0">
            <h2 className="break-words text-lg font-bold text-slate-900 sm:text-xl dark:text-white">
              4. PDF and Image Tools
            </h2>
            <p className="mt-3 text-sm leading-7 text-slate-600 sm:text-base dark:text-slate-400">
              PDF and image processing results may vary depending on the
              original file, format, quality, and processing method. Users
              should check the output file before relying on it.
            </p>
          </section>

          <section className="min-w-0">
            <h2 className="break-words text-lg font-bold text-slate-900 sm:text-xl dark:text-white">
              5. No Professional Advice
            </h2>
            <p className="mt-3 text-sm leading-7 text-slate-600 sm:text-base dark:text-slate-400">
              Toolora does not provide legal, financial, tax, medical, or
              other professional advice. Use qualified professionals when
              making decisions that require specialised expertise.
            </p>
          </section>

          <section className="min-w-0">
            <h2 className="break-words text-lg font-bold text-slate-900 sm:text-xl dark:text-white">
              6. Third-Party Services and Links
            </h2>
            <p className="mt-3 text-sm leading-7 text-slate-600 sm:text-base dark:text-slate-400">
              Toolora may use or link to third-party websites and services.
              We do not control all third-party content, policies, or
              availability. Users should review the relevant third-party
              terms and privacy policies.
            </p>
          </section>

          <section className="min-w-0">
            <h2 className="break-words text-lg font-bold text-slate-900 sm:text-xl dark:text-white">
              7. Service Availability
            </h2>
            <p className="mt-3 text-sm leading-7 text-slate-600 sm:text-base dark:text-slate-400">
              We aim to keep Toolora available, but temporary interruptions,
              maintenance, errors, or technical issues may occur. Continuous
              availability is not guaranteed.
            </p>
          </section>

          <section className="min-w-0">
            <h2 className="break-words text-lg font-bold text-slate-900 sm:text-xl dark:text-white">
              8. Limitation of Liability
            </h2>
            <p className="mt-3 text-sm leading-7 text-slate-600 sm:text-base dark:text-slate-400">
              To the extent permitted by applicable law, Toolora will not
              be responsible for losses arising from reliance on tool
              results, service interruptions, or technical errors. This
              section is subject to applicable consumer protection laws
              and requires legal review before publication.
            </p>
          </section>

          <section className="min-w-0">
            <h2 className="break-words text-lg font-bold text-slate-900 sm:text-xl dark:text-white">
              9. Changes to This Disclaimer
            </h2>
            <p className="mt-3 text-sm leading-7 text-slate-600 sm:text-base dark:text-slate-400">
              We may update this Disclaimer as Toolora develops. Any revised
              version will be published on this page with an updated date.
            </p>
          </section>

          <section className="min-w-0">
            <h2 className="break-words text-lg font-bold text-slate-900 sm:text-xl dark:text-white">
              10. Contact Us
            </h2>
            <p className="mt-3 text-sm leading-7 text-slate-600 sm:text-base dark:text-slate-400">
              If you have questions about this Disclaimer, please contact us.
            </p>
            <Link
              to="/contact"
              className="mt-3 inline-block break-words text-sm font-semibold text-indigo-600 hover:underline sm:text-base dark:text-indigo-400"
            >
              Contact Toolora
            </Link>
          </section>
        </div>

        <p className="mt-5 break-words text-xs leading-6 text-slate-500 sm:mt-6 sm:text-sm dark:text-slate-400">
          Important: This is a development draft, not a substitute for
          professional legal advice. Have it reviewed before publishing.
        </p>
      </div>
    </main>
  )
}

export default Disclaimer
