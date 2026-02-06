import React from 'react'
import { BrowserRouter, Routes, Route } from 'react-router'
import Product from '../pages/Product'
import ProductDetails from '../pages/ProductDetails'

function AppRoutes() {
  return (
    <>
    <BrowserRouter>
        <Routes>
        <Route path='/' element={<Product/>} />
        <Route path='/products/:id' element={<ProductDetails/>}/>
        </Routes>
    
    </BrowserRouter>
    
    
    </>
  )
}

export default AppRoutes
