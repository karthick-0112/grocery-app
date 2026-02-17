import React from 'react'
import { Route, Routes } from 'react-router-dom'
import Home from './Pages/Home'
import Cart from './Pages/Cart'
import Signup from './Pages/Signup'
import Product from './Pages/Product'
import Login from './Pages/Login'
import Layout from './Pages/Layout'
import { Toaster } from 'react-hot-toast'
import './App.css'

const App = () => {
  return (
    <>
     
   <Routes>
  <Route path="/" element={<Layout />}>
    <Route index element={<Home />} />
    <Route path="signup" element={<Signup />} />
    <Route path="login" element={<Login />} />
    <Route path="product" element={<Product />} />
    <Route path="cart" element={<Cart />} />
  </Route>
</Routes>


      <Toaster />
    </>
  )
}

export default App
