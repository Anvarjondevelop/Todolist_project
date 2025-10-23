import React, { useState } from "react";
import {
  MainWrapper,
  TodoContainer,
  TodoInputArea,
  TodoItem,
  ThemeToggleBtn,
} from "./todolist3";
import { Link } from "react-router-dom";

const TodoList3 = () => {
  const [themeMode, setThemeMode] = useState("light");
  const [text, setText] = useState("");
  const [todos, setTodos] = useState([]);
  const [editIndex, setEditIndex] = useState(null);
  const [editText, setEditText] = useState("");

  const handleAdd = () => {
    if (text.trim() === "") return;
    setTodos([...todos, text]);
    setText("");
  };

  const handleDelete = (index) => {
    setTodos(todos.filter((_, i) => i !== index));
  };

  const startEdit = (index) => {
    setEditIndex(index);
    setEditText(todos[index]);
  };

  const saveEdit = (index) => {
    const updated = [...todos];
    updated[index] = editText;
    setTodos(updated);
    setEditIndex(null);
    setEditText("");
  };

  const toggleTheme = () => {
    setThemeMode(themeMode === "dark" ? "light" : "dark");
  };

  return (
    <MainWrapper themeMode={themeMode}>
      <TodoContainer themeMode={themeMode}>
        <TodoInputArea themeMode={themeMode}>
          <input
            type="text"
            placeholder="Add your todo..."
            value={editIndex !== null ? editText : text}
            onChange={(e) =>
              editIndex !== null
                ? setEditText(e.target.value)
                : setText(e.target.value)
            }
          />
          {editIndex !== null ? (
            <button onClick={() => saveEdit(editIndex)} disabled={!editText}>
              💾
            </button>
          ) : (
            <button onClick={handleAdd} disabled={!text}>
              ➕
            </button>
          )}
        </TodoInputArea>

        {todos.map((todo, index) => (
          <TodoItem key={index} themeMode={themeMode}>
            {todo}
            <div>
              <button onClick={() => startEdit(index)}>✏️</button>
              <button onClick={() => handleDelete(index)}>🗑️</button>
            </div>
          </TodoItem>
        ))}

        <ThemeToggleBtn themeMode={themeMode} onClick={toggleTheme}>
          {themeMode === "dark" ? "☀️ Light Mode" : "🌙 Dark Mode"}
        </ThemeToggleBtn>
      </TodoContainer>
      <div style={{ fontSize: "30px" }}>
        <Link to="/"> 🔙 </Link>
      </div>
    </MainWrapper>
  );
};

export default TodoList3;
