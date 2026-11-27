import { useState } from 'react'
import styles from "./Section.module.css";
export const Form = ({ addTodo })=>{
    const [value, setValue] = useState("")
    const handleSubmit = (e) =>{
        e.preventDefault()
        if(!value)return;
        addTodo(value);
        setValue("");
    }

  return (
    <>
    <div className={styles.form}>
        <h2>Criar tarefa</h2>
        <form onSubmit={handleSubmit}>
            <input 
            type="text" 
            placeholder="Digite a sua Tarefa" 
            value={value}
            onChange={(e) => setValue(e.target.value)} 
            />
            <button type="submit" className={styles.crie}>Criar tarefa</button>
        </form>
    </div>
    </>
  )}