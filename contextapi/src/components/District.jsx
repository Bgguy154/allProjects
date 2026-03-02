import React, { useContext } from 'react'
import MyContext from '../context/MyContext'

function District() {
    // const data=useContext(MyContext);
    const {money,name}=useContext(MyContext);//Destructuring
    // console.log(data)
  return (
    <div>{money}
     <h1>{name}</h1>
    </div>

  )
}

export default District