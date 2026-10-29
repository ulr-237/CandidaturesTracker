import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import './index.css'
import App from './App.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    {/* BrowserRouter permet à toute l'application de lire et changer l'adresse */}
    <BrowserRouter>
      <App />
    </BrowserRouter>
  </StrictMode>,
)