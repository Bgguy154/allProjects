import React, { useState } from 'react'
const items=Array.from({length:100},(_,index)=>index+1);
const itemsPerPage=10;
const PaginationComponent = () => {
  let [currentPage,setCurrentPage]=useState(1);
  const totalPages=Math.ceil(items.length/itemsPerPage);
  const currentPageItems=items.slice((currentPage-1)*itemsPerPage,currentPage*itemsPerPage);
  return (
    <>
    {
      currentPageItems.map((item,index)=>{
        return <div key={index}>{item}</div>
      })
    }
    <button disabled={currentPage==1} onClick={()=>setCurrentPage(prev=>prev-1)}>Prev</button>
    <p>{currentPage} of {totalPages}</p>
    <button disabled={currentPage==totalPages} onClick={()=>setCurrentPage(prev=>prev+1)}>Next</button>
    </>
  )
}

export default PaginationComponent