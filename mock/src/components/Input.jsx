import React, { useState } from 'react'

const Input = () => {
    const [value,setValue]=useState("");
    let [arr,setArr]=useState([]);

    function handeleClick(){
        setArr([...arr,value]);
        setValue("");
    }

  return (
    <>
    <label>Name</label>
    <input type='text' onChange={(e)=>setValue(e.target.value)} value={value}/>
    <button onClick={handeleClick}>Save</button>
    {
      value?
      <h1>{value}</h1>
      :""
    }
    {
       arr.map((val,id)=>(
        <div key={id}>{val}</div>
       ))
    }
    
    </>
  )
}

export default Input