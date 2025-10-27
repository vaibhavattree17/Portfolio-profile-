import { useState } from 'react'
import TabbedProfileCard from './components/TabbedProfileCard'
import ImageGallery from './components/ImageGallery'

function App() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-[#0a0a0a] via-[#1a1a2e] to-[#16213e] py-8 px-4 relative overflow-hidden">
      {/* Animated background elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-20 left-10 w-72 h-72 bg-purple-500/10 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute bottom-20 right-10 w-96 h-96 bg-cyan-500/10 rounded-full blur-3xl animate-pulse delay-1000"></div>
        <div className="absolute top-1/2 left-1/2 w-64 h-64 bg-blue-500/10 rounded-full blur-3xl animate-pulse delay-500"></div>
      </div>
      
      <div className="max-w-5xl mx-auto relative z-10 flex items-center justify-center min-h-screen">
        <div className="w-full space-y-8 px-4">
          <TabbedProfileCard />
          <ImageGallery />
        </div>
      </div>
    </div>
  )
}

export default App
