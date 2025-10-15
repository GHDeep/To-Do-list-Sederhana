import TodoItem from "./TodoItem";

export default function TodoList({ list, onDelete, onToggle }) {
  if (list.length === 0) {
    return <p style={{ textAlign: "center" }}>Input TUGAS terlebih dulu ya sayang</p>;
  }

  return (
    <ul style={{ listStyle: "none", padding: 0 }}>
      {list.map((deep) => (
        <TodoItem
          key={deep.id}
          deep={deep}
          onDelete={onDelete}
          onToggle={onToggle}
        />
      ))}
    </ul>
  );
}
