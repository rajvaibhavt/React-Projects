import React from 'react'
import{Routes, Route} from "react-router-dom"
import Recipies from '../pages/Recipies'
import Home from '../pages/Home'
import About from '../pages/About'
import Create from '../pages/Create'
import SingleRecipe from '../pages/Singlerecipe'
function Mainroutes() {
  return (
  <Routes>
 <Route path = "/" element ={<Home/>} />
 <Route path = "/recipies" element ={<Recipies/>} />
 <Route path = "/recipes/detail/:id" element ={<SingleRecipe/>} />
 <Route path = "/about" element ={<About/>} />
 <Route path = "/create" element ={<Create/>} />
  </Routes>
  )
}

export default Mainroutes