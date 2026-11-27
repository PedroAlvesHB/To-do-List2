import { useState } from 'react'
import { Todo } from "./List";
import styles from "./Section.module.css";
import { Form } from "./Form";


export function Section() {
  const [todos, setTodos] = useState([
    {
      id:1,
      text:"Terminar a lição",
      isCompleted:false,
    }
  ]
  )
  const addTodo = (text)=>{
    const newTodos = [...todos,{
      id: Math.floor(Math.random()* 1000),
      text,
      isCompleted: false,
    },
    ];
    setTodos(newTodos);

  }
  const removeTodo = (id)=>{
    const newTodos = [...todos]
    const filteredTodos= newTodos.filter((todo)=>
      todo.id !== id ? todo : null
    );
    setTodos(filteredTodos);
  };
  const completeTodo  = (id)=>{
    const newTodos = [...todos]
    newTodos.map((todo) => todo.id === id ? todo.isCompleted= !todo.isCompleted:todo)
    setTodos(newTodos);

  };

  return (
    <>
      <div className={styles.center}>

        <div className={styles.formula}>
        <div className={styles.title}>
            <h1>To do List</h1>
        </div>
         <Form addTodo={addTodo}/>
        <div >
        {todos.map((todo)=>(
            <Todo 
            key={todo.id} 
            todo={todo} 
            removeTodo={removeTodo}
            completeTodo={completeTodo}
             />
            
          ))}
        </div>

        </div>
      </div>
    </>
  )
}



