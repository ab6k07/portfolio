import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { SkillFilterProvider } from './context/SkillFilterContext'
import './index.css'
import App from './App.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <SkillFilterProvider>
      <App />
    </SkillFilterProvider>
  </StrictMode>,
)
