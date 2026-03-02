import React, { useEffect, useRef, useState } from 'react'

function TodoInput({addTodo}) {
    const [text, settext] = useState("");
    const textRef = useRef();

    useEffect(()=>{
        textRef.current.focus();
    },[])

    const handleForm=(e)=>{
      e.preventDefault();
      if(!text.trim())return;
      addTodo(text);
      settext("");
    }
    return (
        <form onSubmit={handleForm}>
            <input  value={text} placeholder='Enter to do' ref={textRef} onChange={(e)=>settext(e.target.value)}/>
            <button>Add todo</button>
        </form>
    )
}

export default TodoInput