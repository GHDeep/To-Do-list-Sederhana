export default function TodoItem({ deep, onDelete, onToggle }) {
  return (
    <li
      style={{
        fontWeight: "bold",
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        padding: "8px 12px",
        marginBottom: "8px",
        borderRadius: "8px",
        backgroundColor: deep.completed ? "#e0ffe0" : "#f9f9f9",
        border: deep.completed ? "1px solid #45e04aff" : "1px solid #ddd",
      }}
    >
      <span
        style={{
          fontStyle: deep.completed ? "italic" : "normal",
          textDecoration: deep.completed ? "line-through" : "none",
          color: deep.completed ? "#888" : "#000",
          flex: 1,
        }}
      >
        {deep.text}
      </span>

      <div style={{ display: "flex", gap: "6px" }}>
        <button
          onClick={() => onToggle(deep.id)}
          style={{
            backgroundColor: deep.completed ? "#aaa" : "#259e29ff",
            color: "white",
            border: "none",
            borderRadius: "6px",
            padding: "4px 8px",
            cursor: "pointer",
          }}
        >
          {deep.completed ? "Undo" : "Selesai"}
        </button>

        <button
          onClick={() => onDelete(deep.id)}
          style={{
            backgroundColor: "#ff4d4d",
            color: "white",
            border: "none",
            borderRadius: "6px",
            padding: "4px 8px",
            cursor: "pointer",
          }}
        >
          Hapus
        </button>
      </div>
    </li>
  );
}
