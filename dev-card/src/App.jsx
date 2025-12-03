import { useState } from 'react'
import { Github, Linkedin, Mail, ExternalLink, Check } from 'lucide-react'
import './App.css'

function App() {
  const [copied, setCopied] = useState(false)

  const email = "tera_email@example.com" // Yahan apna asli email daalna

  const copyEmail = () => {
    navigator.clipboard.writeText(email)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  return (
    <div className="card-container">
      {/* Background Glow Effect */}
      <div className="glow-bg"></div>

      <div className="card">
        {/* Header / Profile Image */}
        <div className="header">
          <div className="status-badge">
            <span className="dot"></span> Available for Work
          </div>
          <img 
            src="https://api.dicebear.com/9.x/avataaars/svg?seed=Felix" 
            alt="Profile" 
            className="profile-img"
          />
        </div>

        {/* Info Section */}
        <div className="content">
          <h1>Tera Naam</h1>
          <p className="title">Frontend Developer & Freelancer</p>
          
          <p className="bio">
            I build fast, responsive, and profitable websites for businesses using React.js.
            Let's turn your idea into reality.
          </p>

          {/* Skills Tags */}
          <div className="skills">
            <span>React</span>
            <span>JavaScript</span>
            <span>Tailwind</span>
            <span>Vite</span>
          </div>

          {/* Action Buttons */}
          <div className="actions">
            <a href="https://github.com" target="_blank" className="btn icon-btn">
              <Github size={20} />
            </a>
            <a href="https://linkedin.com" target="_blank" className="btn icon-btn">
              <Linkedin size={20} />
            </a>
            <button onClick={copyEmail} className="btn primary-btn">
              {copied ? <Check size={18} /> : <Mail size={18} />}
              {copied ? "Copied!" : "Hire Me"}
            </button>
          </div>
        </div>

        {/* Portfolio Link */}
        <div className="footer">
          <a href="#" className="portfolio-link">
            View Full Portfolio <ExternalLink size={14} />
          </a>
        </div>
      </div>
    </div>
  )
}

export default App