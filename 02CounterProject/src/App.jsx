import { useState,useEffect } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'

function App() {


 let [Counter,setcounter]= useState(15)
   const addvalue =()=>{
    
   setcounter(prevCounter = prevCounter+1)
   setcounter(prevCounter = prevCounter+1)
   setcounter(prevCounter = prevCounter+1)
   setcounter(prevCounter = prevCounter+1)
   }
  
   const removevalue=()=>{
    
    setcounter(Counter-1)
   }

  return (
    <>
     <h1>chai aur code</h1>
     <h2>Counter value :{Counter} </h2>
     <button onClick={addvalue} > Add value{Counter}</button>
     <br />
     <button onClick={removevalue}>remove value{Counter}</button>
     <footer>{Counter}</footer>
      
    </>
  )
}

export default App
