import React from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import App from './App'
import User from './pages/User'
import Professional from './pages/Professional'
import Analysis from './pages/analysis/Analysis'
import Recommendations from './pages/recommendations/Recommendations'
import Consultations from './pages/consultations/Consultations'
import Contact from './pages/contact/Contact'
import './index.css'
import { AppProvider } from './context/AppContext'

createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <AppProvider>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<App />} />
          <Route path="/user" element={<User />} />
          <Route path="/professional" element={<Professional />} />
          <Route path="/analysis" element={<Analysis />} />
          <Route path="/recommendations" element={<Recommendations />} />
          <Route path="/consultations" element={<Consultations />} />
          <Route path="/contact" element={<Contact />} />
        </Routes>
      </BrowserRouter>
    </AppProvider>
  </React.StrictMode>
)
