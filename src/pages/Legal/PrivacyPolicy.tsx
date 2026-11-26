
import { Link } from 'react-router-dom'
import { ShieldCheck, ArrowLeft } from 'lucide-react'

function PrivacyPolicy() {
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
            <ShieldCheck size={26} />
          </div>

          <h1 className="break-words text-3xl font-bold leading-tight text-slate-900 sm:text-4xl dark:text-white">
            Privacy Policy
          </h1>

          <p className="mt-3 text-xs text-slate-500 sm:text-sm dark:text-slate-400">
            Last updated: {lastUpdated}
          </p>

          <p className="mt-4 text-sm leading-7 text-slate-600 sm:mt-5 sm:text-base dark:text-slate-400">
            This Privacy Policy explains how Toolora plans to collect, use,
            store, and protect information when you use our website and tools.
            This is a starter policy and must be reviewed and updated to match
            the actual services before publication.
          </p>
        </div>

        <div className="min-w-0 space-y-7 rounded-xl border border-slate-200 bg-white p-5 sm:space-y-8 sm:rounded-2xl sm:p-7 md:p-10 dark:border-slate-800 dark:bg-slate-900">
          <section className="min-w-0">
            <h2 className="break-words text-lg font-bold text-slate-900 sm:text-xl dark:text-white">
              1. Information We May Collect
            </h2>
            <p className="mt-3 text-sm leading-7 text-slate-600 sm:text-base dark:text-slate-400">
              Depending on the features you use, Toolora may collect:
            </p>
            <ul className="mt-3 list-disc space-y-2 pl-5 text-sm leading-7 text-slate-600 sm:pl-6 sm:text-base dark:text-slate-400">
              <li>Account information such as name and email address.</li>
              <li>Information you provide through contact forms.</li>
              <li>Files uploaded for processing by our tools.</li>
              <li>Basic technical information such as browser and device details.</li>
              <li>Usage information needed to operate and improve the platform.</li>
            </ul>
          </section>

          <section className="min-w-0">
            <h2 className="break-words text-lg font-bold text-slate-900 sm:text-xl dark:text-white">
              2. How We May Use Information
            </h2>
            <p className="mt-3 text-sm leading-7 text-slate-600 sm:text-base dark:text-slate-400">
              Information may be used to:
            </p>
            <ul className="mt-3 list-disc space-y-2 pl-5 text-sm leading-7 text-slate-600 sm:pl-6 sm:text-base dark:text-slate-400">
              <li>Provide and operate Toolora services.</li>
              <li>Manage accounts and subscriptions.</li>
              <li>Process files and user requests.</li>
              <li>Respond to questions and support requests.</li>
              <li>Maintain platform security and prevent misuse.</li>
              <li>Understand usage and improve our tools.</li>
            </ul>
          </section>

          <section className="min-w-0">
            <h2 className="break-words text-lg font-bold text-slate-900 sm:text-xl dark:text-white">
              3. Uploaded Files
            </h2>
            <p className="mt-3 text-sm leading-7 text-slate-600 sm:text-base dark:text-slate-400">
              Some Toolora features may require you to upload files. The way
              files are processed, stored, retained, and deleted will depend
              on the specific tool and its technical implementation. We will
              publish accurate retention and deletion details before enabling
              file-processing services.
            </p>
          </section>

          <section className="min-w-0">
            <h2 className="break-words text-lg font-bold text-slate-900 sm:text-xl dark:text-white">
              4. Cookies and Similar Technologies
            </h2>
            <p className="mt-3 text-sm leading-7 text-slate-600 sm:text-base dark:text-slate-400">
              Toolora may use cookies or similar technologies for essential
              website functionality, preferences, analytics, and advertising.
              Details about the technologies actually used and available
              choices will be provided when these features are implemented.
            </p>
          </section>

          <section className="min-w-0">
            <h2 className="break-words text-lg font-bold text-slate-900 sm:text-xl dark:text-white">
              5. Third-Party Services
            </h2>
            <p className="mt-3 text-sm leading-7 text-slate-600 sm:text-base dark:text-slate-400">
              Toolora may use third-party providers for authentication,
              hosting, file storage, payments, analytics, and advertising.
              Those providers may process information as required to provide
              their services. Applicable provider details will be disclosed
              in the final policy.
            </p>
          </section>

          <section className="min-w-0">
            <h2 className="break-words text-lg font-bold text-slate-900 sm:text-xl dark:text-white">
              6. Data Security
            </h2>
            <p className="mt-3 text-sm leading-7 text-slate-600 sm:text-base dark:text-slate-400">
              We intend to use appropriate technical and organisational
              measures to protect information. However, no internet-based
              service can guarantee absolute security.
            </p>
          </section>

          <section className="min-w-0">
            <h2 className="break-words text-lg font-bold text-slate-900 sm:text-xl dark:text-white">
              7. Your Privacy Rights
            </h2>
            <p className="mt-3 text-sm leading-7 text-slate-600 sm:text-base dark:text-slate-400">
              Depending on applicable law, you may have rights to access,
              correct, or request deletion of your personal information.
              The process for submitting such requests will be published
              before launch.
            </p>
          </section>

          <section className="min-w-0">
            <h2 className="break-words text-lg font-bold text-slate-900 sm:text-xl dark:text-white">
              8. Children's Privacy
            </h2>
            <p className="mt-3 text-sm leading-7 text-slate-600 sm:text-base dark:text-slate-400">
              Toolora is not intentionally designed to collect personal
              information from children without appropriate authorisation
              where required by law.
            </p>
          </section>

          <section className="min-w-0">
            <h2 className="break-words text-lg font-bold text-slate-900 sm:text-xl dark:text-white">
              9. Changes to This Policy
            </h2>
            <p className="mt-3 text-sm leading-7 text-slate-600 sm:text-base dark:text-slate-400">
              We may update this Privacy Policy as our services and practices
              change. The latest version will be published on this page with
              its updated date.
            </p>
          </section>

          <section className="min-w-0">
            <h2 className="break-words text-lg font-bold text-slate-900 sm:text-xl dark:text-white">
              10. Contact Us
            </h2>
            <p className="mt-3 text-sm leading-7 text-slate-600 sm:text-base dark:text-slate-400">
              If you have questions about this Privacy Policy, please contact
              us through our contact page.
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
          Important: This is a development draft, not a final legal policy.
          Review it with a qualified legal professional and replace all
          implementation-dependent statements with your actual practices
          before launching Toolora.
        </p>
      </div>
    </main>
  )
}

export default PrivacyPolicy
