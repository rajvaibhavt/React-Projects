import React from "react"
import Mainroutes from "./routes/Mainroutes"
import Navbar from "./components/Navbar"
function App() {
  

  return (
    <>
     <div className="  py-10 px-15 font-thin w-screen h-screen bg-gray-500  text-3xl">
      <Navbar/>
     < Mainroutes/>
     </div>
        
     
    </>
  )
}

export default App
