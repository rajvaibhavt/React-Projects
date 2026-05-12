import React from 'react'
import { Route, Routes } from 'react-router-dom'
import Home from "../component/Home"

import Product from "../component/Product"
import Service from "../component/Service"
import About from "../component/About"
import Productdetails from '../component/Productdetails'
function Mainroute() {
  return (
    <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/product" element={<Product />} />
        <Route path="/product/detail/:name" element={<Productdetails />} />
        <Route path="/service" element={<Service />} />
        <Route path="/about" element={<About />} />
      </Routes>
  )
}

export default Mainroute