import React, { useCallback, useEffect, useMemo, useState } from 'react'
import FilterButtons from './FilterButtons';
import TodoList from './TodoList';
import TodoStats from './TodoStats';
import TodoInput from './TodoInput';

function TodoContainer() {
    const [todos,setTodos]=useState([]);
    const [filter,setFilter]=useState("all");

    useEffect(()=>{
      localStorage.setItem("todos",JSON.stringify(todos));
    },[todos]);

    const addTodo=useCallback((text)=>{
       const newTodo={
        id:Date.now(),
        text,
        completed:false
       }
       setTodos((prev)=>[...prev,newTodo]);
    },[])

    const toggleTodo=useCallback((id)=>{
        setTodos((prev)=>
        prev.map((todo)=>
        todo.id==id?{...todo,completed:!todo.completed}:todo))
    },[])

    const deleteTodo=useCallback((id)=>{
      setTodos((prev)=>prev.filter((todo)=>todo.id!==id));
    },[])

    const filteredTodos=useMemo(()=>{
        if(filter=="active"){
            return todos.filter((t)=>!t.completed)
        }
        if(filter==="completed"){
            return todos.filter((t)=>t.completed);
        }
        return todos;
    },[todos,filter])
  return (
    <div>
        <TodoInput addTodo={addTodo}/>
          <FilterButtons setFilter={setFilter}/>
          <TodoList
            todos={filteredTodos}
            toggleTodo={toggleTodo}
            deleteTodo={deleteTodo}
          />
          <TodoStats todos={todos}/>
    </div>
  )
}

export default TodoContainer