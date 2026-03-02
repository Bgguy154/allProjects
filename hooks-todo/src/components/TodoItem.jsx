import { memo } from "react";

const TodoItem=memo(({todo,toggleTodo,deleteTodo})=>{
    console.log("rendering",todo.text);

    return (
        <div>
            <span onClick={()=>toggleTodo(todo.id)}
                 style={{
                    textDecoration:todo.completed
                    ?"line-through"
                    :"none",
                    cursor:"pointer",
                 }}   > 
                 {todo.text}
            </span>
            <button onClick={()=>deleteTodo(todo.id)}>Delete</button>
        </div>
    )
})

export default TodoItem