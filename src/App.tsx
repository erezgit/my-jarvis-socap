import { Routes, Route } from 'react-router-dom'
import { MobileNavProvider } from './contexts/mobile-nav'
import { Sidebar } from './components/sidebar'
import { MobileHeader } from './components/mobile-header'

// Pages
import Product from './pages/Product'
import Research from './pages/Research'
import LegalAnalysis from './pages/LegalAnalysis'
import SessionNotes from './pages/SessionNotes'

function App() {
  return (
    <MobileNavProvider>
      <Routes>
        {/* Main app with sidebar layout */}
        <Route path="*" element={
          <div className="flex h-screen flex-col md:flex-row">
            {/* Mobile Header - only visible on mobile */}
            <MobileHeader />

            {/* Sidebar - hidden on mobile, visible on md+ */}
            <Sidebar />

            <main className="flex-1 overflow-auto">
              <Routes>
                <Route path="/" element={<Product />} />
                <Route path="/product" element={<Product />} />
                <Route path="/research" element={<Research />} />
                <Route path="/legal" element={<LegalAnalysis />} />
                <Route path="/notes" element={<SessionNotes />} />
              </Routes>
            </main>
          </div>
        } />
      </Routes>
    </MobileNavProvider>
  )
}

export default App
