import React from 'react'
import { Link } from 'react-router-dom'

export default function App() {
  return (
    <div className="min-h-screen bg-background flex items-center justify-center px-6">
      <main className="max-w-4xl w-full">
        <div className="bg-card/80 backdrop-blur-md rounded-2xl shadow-lg p-10 md:p-16">
          <header className="text-center" role="banner">
            <div className="flex items-center justify-center gap-3">
              <svg className="w-10 h-10 text-primary" viewBox="0 0 24 24" fill="none" aria-hidden>
                <rect x="2" y="7" width="20" height="10" rx="2" fill="#6366f1" opacity="0.12"></rect>
                <path d="M12 7v10M7 12h10" stroke="#6366f1" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
              </svg>

              <h1 className="text-4xl sm:text-5xl font-extrabold text-text-primary">MediTrust</h1>
            </div>

            <p className="mt-4 text-lg muted max-w-2xl mx-auto">
              A Blockchain-Backed Trust Layer for Healthcare &amp; Veterinary Consultations
            </p>
          </header>

          <section className="mt-10 flex flex-col sm:flex-row sm:justify-center gap-4">
            <Link
              to="/user"
              className="inline-flex items-center justify-center px-6 py-3 rounded-md font-medium btn-primary shadow focus:outline-none focus-visible:ring-2 focus-visible:ring-primary"
            >
              Continue as User
            </Link>

            <Link
              to="/professional"
              className="inline-flex items-center justify-center px-6 py-3 rounded-md font-medium border border-divider text-text-primary bg-card shadow hover:bg-surface focus:outline-none focus-visible:ring-2 focus-visible:ring-divider"
            >
              Continue as Professional
            </Link>
          </section>

          <footer className="mt-8 text-sm muted text-center">
            Trusted, private, and designed for professionals and pet/medical care providers.
          </footer>
        </div>
      </main>
    </div>
  )
}
