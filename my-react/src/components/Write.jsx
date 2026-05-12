import React, { useState } from 'react'

 
 
function Write(props) {
    console.log(props);
     const[fullname , setfullname]= useState("")
 const[age, setage]= useState(1)


 const  submithandler =(e)=>{
  e.preventDefault();
  const newuser = {fullname,age}
 console.log(newuser);
 // set the user in the setusers 

 }

  return (
    <div>
 <h1> register user </h1>
      <form  onSubmit={submithandler}>
        <input
        onChange={(e)=>{
 setfullname(e.target.value)}}
        value={fullname}
        type="text"  placeholder="full name"/>
        <input onChange={(e)=>{
 setage(e.target.value)}} value={age} type="number"  placeholder="age"/>
        <button>submit</button>
      </form>

    </div>
  )
}

export default Write