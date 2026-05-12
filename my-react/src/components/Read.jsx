import React from 'react'

function Read(props) {
    const users = props.users
    const setusers = props.setusers
    console.log(props)
    const renderuser = users.map((user , index)=>{
  return <li key = {index}>name:{user.name}</li>

 });
 
  return (
    <div>
         <div>user data</div>
      <ol>{renderuser}</ol>
        
    </div>
  )
}

export default Read