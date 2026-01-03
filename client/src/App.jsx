import React from 'react'
import "./App.css"
import L from './ui/L.jsx'
import Card from './components/Card.jsx'
import Login from './pages/Login.jsx'
import {BrowserRouter, Routes, Route} from "react-router-dom"
function App() {
  return (
    <div>
      <BrowserRouter>
       <Routes>
        <Route path="/truck" element={<L/>} />
        <Route path="/card" element={<Card/>} />        
        <Route path="/login" element={<Login/>} />        

       </Routes>
      </BrowserRouter>
    </div>
  )
}

export default App