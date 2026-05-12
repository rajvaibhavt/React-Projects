import React from 'react'
import { useNavigate,useParams } from 'react-router-dom'

function Productdetails() {
      const back = useNavigate();
      const param = useParams();
      console.log(param)
  const navigate=()=>{
    back("/product")

  }
  return (
    <div>
        <h1>{param.name}</h1>
        <h2> Product details</h2>
        <button  onClick={navigate} className=' bg-red-500  text-yellow-400 px-4 py-2 rounded'>go back</button>
    </div>

  )
}

export default Productdetails