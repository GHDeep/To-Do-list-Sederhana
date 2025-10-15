import { useState } from "react";
import TodoInput from "./Komponen/TodoInput";
import TodoList from "./Komponen/TodoList";

export default function App() {
  const [list, setList] = useState([]);

const addTodo = (text) => {
  const newTodo = {
    id: Date.now(), text, completed: false,};
  setList([newTodo, ...list]); 
};

  const deleteTodo = (id) => {
    setList(list.filter((deep) => deep.id !== id));
  };


  const toggleTodo = (id) => {
    setList(
      list.map((deep) =>
        deep.id === id ? { ...deep, completed: !deep.completed } : deep
      )
    );
  };

  return (
    <div
      style={{
        maxWidth: "flex 400px",
        margin: "50px auto",
        padding: 20,
        borderRadius: 12,
        boxShadow: "0 0 10px rgba(0,0,0,0.1)",
        backgroundColor: "#8a0246ff",
        fontFamily: "sans-serif",
      }}
    >
      <h1 style={{ textAlign: "center" }}>📝 TO-DO-LIST APP</h1>
      <TodoInput onAdd={addTodo} />
      <TodoList list={list} onDelete={deleteTodo} onToggle={toggleTodo} />
    </div>
  );
}


