import React, { useMemo } from 'react'

function TodoStats({todos}) {
    const completed=useMemo(()=>{
       return todos.filter((todo)=>todo.completed).length;
    },[todos])
  return (
    <div>Completed:{completed}</div>
  )
}

export default TodoStats