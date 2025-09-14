import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './App'
import { ThemeProvider } from './context/ThemeContext'
import { PWAProvider } from './context/PWAContext'
import './index.css'

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <ThemeProvider>
      <PWAProvider>
        <App />
      </PWAProvider>
    </ThemeProvider>
  </React.StrictMode>,
)