import React, { useEffect, useState } from 'react'

const App = () => {
  // localStorage.setItem('name','krish');
  // localStorage.removeItem('name');
  // const name= localStorage.getItem('name');
  // console.log(name);
  
const [a,seta] = useState(0);
const [b,setb] = useState(0);

useEffect(()=>{
  console.log("started");
  
},[a,b]);

  return (
    <div>
      <div>{a}</div>
      <button onClick={()=>{
        seta(a+1)
      }}>inc</button>
      <div>{b}</div>
      <button onClick={()=>{
        setb(b-1)
      }}>dec</button>
    </div>
  )
}

export default App
