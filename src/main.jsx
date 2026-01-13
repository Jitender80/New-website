import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import ContextServiceData from './ContextData/ContextServiceData.jsx'


createRoot(document.getElementById('root')).render(
  <ContextServiceData>
    <App />
  </ContextServiceData>
)
