import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'
import LoginPage from './App/Pages/LoginPage'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import AdminDashboard from './App/Pages/AdminDashboard'

function App() {
  

  return (
   <>
   <BrowserRouter>
   <Routes>
    <Route path='/' element={<LoginPage />} />
    <Route path='/admin-dashboard' element={<AdminDashboard />} />
    
   </Routes>
   </BrowserRouter>
   </>
  )
}

export default App
