import {useState,useCallback, useEffect,useRef} from 'react'

import "./App.css"

function App(){

  const [ length,setlength]=useState(8)
  const [numberallowed,setnumberallowed]=useState(false);
  const[charallowed,setcharallowed]=useState(false);
  const [password,setpassword]= useState("")


  // refhook
  const passwordref = useRef(null)

  // usecallbackhook

  const passwordgenerator = useCallback(()=>{
    let pass = ""
    let str = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz"
    if(numberallowed){
      str+="0123456789"
    }
    if(charallowed){
      str+="!@#$%^&*()"
    } 
    for (let index = 1; index <= length; index++) {
      let char = Math.floor(Math.random()*str.length +1)
      pass += str.charAt(char)
      
    }
    setpassword(pass);
  },[length,numberallowed,charallowed,setpassword])

// for copying the password

const copypasswordtoclipboard = useCallback(()=>{ 
  passwordref.current?.select();

  window.navigator.clipboard.writeText(password)})


// useffect hook 
//  this hook state that if any change in the following dependicience occur their is a change in password
  useEffect(()=>{
    passwordgenerator()
  },[length,numberallowed,charallowed,passwordgenerator])

  return(
    
    <>
    <div className='w-full max-w-md mz-auto shadow-md rounded-lg px-4 py-8 my-8 text-orange-500 bg-gray-500'> 
      <h1 className=' text-white text-center my-3'> password generator</h1>
      <div className = " flex shadow rounded-lg overflow-hidden md-4 bg-white">
     
      <input type="text" 
      value ={password}
      className='outline-none w-full py-1 px-3'
      placeholder='password'
      readOnly
      ref={passwordref}/>
      <button  onClick ={copypasswordtoclipboard}className='outline-none bg-blue-700 text-shadow-white px-3 py-0.5 shrink-0'> copy</button>
    </div>
    <div className=' "flex text-sm gap-x-2'></div>
    <div className=' "flex item-center gap-x-1'>
     <input 
     type="range" 
     min= {6}
     max={100}
     value={length}
     className='cursor-pointer'
     onChange={(e)=>{
      setlength(e.target.value)
     }}/>
     <label>Length:{length}</label>
    </div>
    <div className=' flex item-center gap-x-1'>
      <input type="checkbox" defaultChecked={numberallowed} id="numberInput"  onChange={()=>{
        setnumberallowed((prev)=>!prev)
      }}/>

    <label htmlFor='numberinput'> Numbers</label>
</div>
      
    <div className=' flex item-center gap-x-1'>
      <input type="checkbox" defaultChecked={charallowed} id="characterInput"  onChange={()=>{
        setcharallowed((prev)=>!prev)
      }}/>

    <label htmlFor='characterInput'> character</label>

      
    </div>
    </div>
    
     
    
    </>
  )
}
export default App