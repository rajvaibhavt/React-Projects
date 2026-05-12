import { useState } from 'react'


const App = ()=>{
  const[todos, settodos] = useState([
    {id:1,title:"kaam kr le" , iscompleted : false},
  ]);
  const [ title,settitle]= useState("")
  return(
  <div> 
    <h1> create task </h1>
    <form>
       <input onChange={(e)=> settitle(e.target.value)} value={title} type="text" placeholder='title' />
       <br />
       <input onChange={(e)=>console.log(e.target.value)} type="checkbox" />completed
       <br />
       <br />
       <input onChange={(e)=> console.log(e.target.value)} type="radio" />male
       <button>create todo</button>

    </form>
    </div>
  )}
export default App