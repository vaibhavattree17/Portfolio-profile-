import { useState } from 'react'

const TabbedProfileCard = () => {
  const [activeTab, setActiveTab] = useState('about')

  const tabs = [
    { id: 'about', label: 'About Me' },
    { id: 'experiences', label: 'Experiences' },
    { id: 'recommended', label: 'Recommended' }
  ]

  const content = {
    about: "Hello! I'm Vaibhav Chaudhary, a frontend development enthusiast with a strong foundation in HTML, CSS, JavaScript, and React. I'm passionate about crafting responsive, user-centric interfaces and bringing designs to life with clean, scalable code.\n\nCurrently, I'm seeking a frontend development internship where I can contribute to real-world projects, grow under mentorship, and continue learning best practices in UI/UX, accessibility, and performance optimization.\n\nI thrive in collaborative environments, enjoy debugging the details, and am always eager to explore new tools in the modern frontend ecosystem.\n\nTECHNICAL SKILLS\nLanguages: JavaScript, Python, Java, C, HTML, CSS\nFrameworks & Libraries: React, Node.js, Next.js, Tailwind CSS, Bootstrap\nDeveloper Tools: Git, VS Code, Firebase, Netlify, GitHub\nAI Tools & Agents: Cursor, GitHub Copilot, Lovable, Windsurf, Bolt, MCX, Claude Code\nCore Concepts: Operating Systems, Data Structures and Algorithms, Machine Learning",
    experiences: "I'm currently in my first year of Computer Science, and I've been diving deep into web development for the past year. What really excites me is building things that people can actually use.\n\nI've participated in several hackathons where I got to work with amazing teammates under tight deadlines. Those experiences taught me a lot about collaboration, problem-solving under pressure, and how to quickly learn new technologies when needed.\n\nCERTIFICATIONS & ACHIEVEMENTS\n\n🏆 Internal Smart India Hackathon (SIH) 2025 - Sept. 2025\nTeam: Bug Busters | Project: Automated Attendance System | Sharda University\n• Secured 2 rounds of evaluation, demonstrating strong technical competency and innovation\n• Developed an Automated Attendance System leveraging AI and ML technologies to address real-world educational challenges\n\n🏆 Sustain-a-thon 2025 - Oct. 2025\nTeam: Team X | Project: E-Learning Platform for Rural Areas | Sharda University\n• Developed an offline-first e-learning platform designed for rural areas with low/intermittent internet connectivity",
    recommended: "Things I'd recommend to anyone starting in frontend development:\n\n• Build real projects, not just tutorials - that's where the actual learning happens\n• Don't skip the fundamentals - understanding vanilla JavaScript deeply makes React so much easier\n• Join hackathons even if you feel unprepared - you'll learn more in 24 hours than weeks of solo coding\n• Read other people's code on GitHub - it's like getting free mentorship\n• Focus on responsive design from day one - mobile-first isn't just a buzzword\n• DevTools are your best friend - learn to debug efficiently and you'll save hours"
  }

  return (
    <div className="bg-gradient-to-br from-[#1f2937] to-[#111827] rounded-3xl shadow-2xl p-8 md:p-10 border border-cyan-500/20 backdrop-blur-xl relative overflow-hidden group hover:border-cyan-500/40 transition-all duration-500">
      {/* Glowing corner accent */}
      <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-cyan-500/20 to-purple-500/20 blur-3xl rounded-full -translate-y-1/2 translate-x-1/2 group-hover:scale-150 transition-transform duration-700"></div>
      
      {/* Question mark icon with glow */}
      <div className="flex items-center justify-between mb-8 relative z-10">
        <div className="flex items-center gap-2">
          <div className="w-10 h-10 rounded-full bg-gradient-to-br from-cyan-500/30 to-purple-500/30 flex items-center justify-center text-cyan-400 text-base font-bold shadow-lg shadow-cyan-500/20 hover:shadow-cyan-500/40 transition-all duration-300 hover:scale-110 cursor-pointer border border-cyan-500/30">
            ?
          </div>
        </div>
      </div>

      {/* Tabs */}
      <div className="bg-black/40 rounded-3xl p-2.5 mb-8 inline-flex gap-2 backdrop-blur-sm border border-white/5 relative z-10">
        {tabs.map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            className={`px-8 py-3.5 rounded-2xl font-medium text-base transition-all duration-300 relative overflow-hidden ${
              activeTab === tab.id
                ? 'bg-gradient-to-r from-cyan-500/20 to-purple-500/20 text-white shadow-lg shadow-cyan-500/20 border border-cyan-500/30'
                : 'text-gray-400 hover:text-white hover:bg-white/5'
            }`}
          >
            {activeTab === tab.id && (
              <div className="absolute inset-0 bg-gradient-to-r from-cyan-500/10 to-purple-500/10 animate-pulse"></div>
            )}
            <span className="relative z-10">{tab.label}</span>
          </button>
        ))}
      </div>

      {/* Content */}
      <div className="mt-8 relative z-10">
        <div className="text-gray-300 text-lg leading-relaxed max-h-64 overflow-y-auto pr-2 whitespace-pre-line">
          {content[activeTab]}
        </div>
      </div>

      {/* Divider line at bottom with gradient */}
      <div className="mt-6 pt-4 border-t border-gradient-to-r from-transparent via-cyan-500/30 to-transparent relative z-10">
        <div className="h-px bg-gradient-to-r from-transparent via-cyan-500/50 to-transparent"></div>
      </div>
    </div>
  )
}

export default TabbedProfileCard
