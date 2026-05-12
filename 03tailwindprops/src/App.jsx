import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import Card from './components/card'

 function App(){

  return (
    <>
       <h1 className='bg-green-900 text-black p-4 rounded-xl mb-4'>tailwind test</h1>
       <Card username ="raj" btn_text="clickme"/>
       <Card username = "vaibhav"btn_text="clickme"/>
       <Card username = "tiwari"btn_text="clickme"/>
       <Card/>
       
        
    </>
  )

 }
export default App
