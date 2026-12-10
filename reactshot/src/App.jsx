import { useState } from 'react'


import './App.css'
import { Routes, Route } from 'react-router-dom'
import Home from './pages/Home'
import Products from './pages/Products'
import Cart from './pages/Cart'
import Login from './pages/Login'
import NotFound from './pages/NotFound' 
import Register from './pages/Register'  


function App() {

  

  return (
    <div className="flex min-h-screen flex-col bg-slate-50 text-slate-900">
      <h1>navbar</h1>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/products" element={<Products />} />
        <Route path="/cart" element={<Cart />} />
        <Route path="/login" element={<Login />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
     //routing branch create and push commit wip commit
    </div>
  )
}

export default App
