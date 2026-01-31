import { Routes, Route } from 'react-router-dom'
import { MobileNavProvider } from './contexts/mobile-nav'
import { Sidebar } from './components/sidebar'
import { MobileHeader } from './components/mobile-header'
import { VoicePlayer } from './components/VoicePlayer'

// Pages
import Dashboard from './pages/Dashboard'
import Memory from './pages/Memory'
import JarvisOnVK from './pages/JarvisOnVK'
import JarvisVK from './pages/JarvisVK'
import Roadmap from './pages/Roadmap'
import ClaudeMD from './pages/ClaudeMD'
import Skills from './pages/Skills'
import VoiceHistory from './pages/VoiceHistory'
import Architecture from './pages/Architecture'
import Product from './pages/Product'
import Marketing from './pages/Marketing'
import Expression from './pages/Expression'
import Zen from './pages/Zen'
import MissionControl from './pages/MissionControl'
import Research from './pages/Research'
import ProcessEvolution from './pages/ProcessEvolution'
import KnowledgeBase from './pages/KnowledgeBase'
import YouTubeVideos from './pages/YouTubeVideos'
import Learning from './pages/Learning'
import OpenCodeInterview from './components/docs/knowledge-base/youtube/open-code'

function App() {
  return (
    <MobileNavProvider>
      {/* Floating voice player - bottom left */}
      <VoicePlayer />

      {/* JARVIS NAVIGATION: Set to true to show zen mode */}
      {false ? <Zen /> : (
      <Routes>
        {/* Zen page - fullscreen, no layout */}
        <Route path="/zen" element={<Zen />} />

        {/* Main app with sidebar layout */}
        <Route path="*" element={
          <div className="flex h-screen flex-col md:flex-row">
            {/* Mobile Header - only visible on mobile */}
            <MobileHeader />

            {/* Sidebar - hidden on mobile, visible on md+ */}
            <Sidebar />

            <main className="flex-1 overflow-auto">
              <Routes>
                <Route path="/" element={<Dashboard />} />
                <Route path="/memory" element={<Memory />} />
                <Route path="/jarvis-on-vk" element={<JarvisOnVK />} />
                <Route path="/jarvis-vk" element={<JarvisVK />} />
                <Route path="/roadmap" element={<Roadmap />} />
                <Route path="/claudemd" element={<ClaudeMD />} />
                <Route path="/skills" element={<Skills />} />
                <Route path="/voice-history" element={<VoiceHistory />} />
                <Route path="/architecture" element={<Architecture />} />
                <Route path="/product" element={<Product />} />
                <Route path="/marketing" element={<Marketing />} />
                <Route path="/expression" element={<Expression />} />
                <Route path="/mission-control" element={<MissionControl />} />
                <Route path="/research" element={<Research />} />
                <Route path="/process-evolution" element={<ProcessEvolution />} />
                <Route path="/knowledge-base" element={<KnowledgeBase />} />
                <Route path="/knowledge-base/youtube" element={<YouTubeVideos />} />
                <Route path="/learning" element={<Learning />} />
                <Route path="/knowledge-base/youtube/open-code" element={<OpenCodeInterview />} />
                <Route path="/users" element={<div className="p-6"><h1 className="text-2xl font-bold text-[#e6edf3]">Users</h1><p className="text-[#8b949e] mt-2">User management coming soon.</p></div>} />
              </Routes>
            </main>
          </div>
        } />
      </Routes>
      )}
    </MobileNavProvider>
  )
}

export default App
