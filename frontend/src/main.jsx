import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import './index.css'
import App from './App.jsx'
import { OpdSimulationProvider } from './context/OpdSimulationContext.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <BrowserRouter>
      <OpdSimulationProvider>
        <App />
      </OpdSimulationProvider>
    </BrowserRouter>
  </StrictMode>,
)
