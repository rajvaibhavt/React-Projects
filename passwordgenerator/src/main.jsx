import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
// Change "App" to "QuickFixoApp" here to match your usage below
import App from './App.jsx' 

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>,
)