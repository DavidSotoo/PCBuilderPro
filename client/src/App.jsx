import Builder from './pages/Builder'

function App() {
  return (
    <div className="min-h-screen bg-[var(--color-dark-bg)]">
      {/* Top Navbar */}
      <nav className="bg-[#18181b] border-b border-[var(--color-dark-border)] px-6 py-4">
        <div className="max-w-6xl mx-auto flex items-center">
          <div className="flex items-center gap-2">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8 text-[var(--color-nvidia)]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 12h14M5 12a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v4a2 2 0 01-2 2M5 12a2 2 0 00-2 2v4a2 2 0 002 2h14a2 2 0 002-2v-4a2 2 0 00-2-2m-2-4h.01M17 16h.01" />
            </svg>
            <span className="text-xl font-bold text-white tracking-wide">
              PC<span className="text-[var(--color-nvidia)]">Builder</span>Pro
            </span>
          </div>
        </div>
      </nav>

      {/* Main Content */}
      <main>
        <Builder />
      </main>
    </div>
  )
}

export default App
