import { useState } from 'react'

import './App.css'
import Read from './components/Read';
import Write from './components/write';

function App() {
  
 const[users, setusers] = useState([
  {name:"jhon", age:12},
  {name:"jho", age:14}
 ]);
 
  return (
    <>
    <div>
           <Write/>
            
           <Read users = {users} setusers = {setusers}/>
  
      
      </div>
        
    </>
  )
}

export default App
