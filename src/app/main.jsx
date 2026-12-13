import React from 'react'
import ReactDOM from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import App from './App.jsx'
import { LanguageProvider } from '../features/i18n/LanguageContext.jsx'
import '@fontsource/prata'
import '@fontsource-variable/golos-text'
import '../assets/styles/variables.css'
import '../assets/styles/global.css'

import { installMotionTokens } from '../features/animations/timing'

installMotionTokens()
ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <BrowserRouter>
      <LanguageProvider>
        <App />
      </LanguageProvider>
    </BrowserRouter>
  </React.StrictMode>
)
import '../assets/styles/noir.css'
