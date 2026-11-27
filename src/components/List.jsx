import { useState } from 'react'
import { Section } from "./Section";
import styles from "./Section.module.css";

export const Todo = ({ todo , removeTodo , completeTodo})=>{
  return (
    <>
      <div className={styles.do}>
        <div className={styles.content} style={{textDecoration: todo.isCompleted ? "line-through": ""}}>
          <p>{todo.text}</p>
        </div>
        <input type="checkbox" className={styles.comple} onClick={() =>completeTodo(todo.id)}></input>
        <button className={styles.remo} onClick={() =>removeTodo(todo.id)}>X</button>
      </div>
    </>
  )}
 


