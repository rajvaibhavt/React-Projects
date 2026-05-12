import React from 'react'
import { useNavigate } from 'react-router-dom'
function Product() {
  const navigate = useNavigate();
  const navigatorhandler=(name)=>{
 navigate(`/product/detail/${name}`)

  }
  return (
    <div>
      <h1 className=' text-3xl font-thin mb-4'> Products</h1>
      <div>
        <h1 className='text-2xl font-thin'>product1</h1>
        <button onClick={() => navigatorhandler("product 1")} className=' bg-red-500  text-yellow-400 px-4 py-2 rounded'>see details</button>
        <h1 className='text-2xl font-thin'>product2</h1>
        <button onClick={ () => navigatorhandler("product 2")} className=' bg-red-500  text-yellow-400 px-4 py-2 rounded'>see details</button>
        
      </div>

  
      </div>
  )
}

export default Product