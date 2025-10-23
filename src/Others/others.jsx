import React from "react";
import { useState } from "react";
import { Container } from "../Home/home";

const Others1 = () => {
  const [count, setCounter] = useState(0);
  function increment() {
    setCounter(count + 1);
  }
  function decrement() {
    if (count > 0) setCounter(count - 1);
  }
  function reset() {
    setCounter(0);
  }

  const [name, setName] = useState("");

  //////////////////////////////////////

  const [newTask, setNewTask] = useState("");
  const [addTask, setAddTask] = useState([]);

  function addtask() {
    if (newTask.trim() === "") return;
    setAddTask([...addTask, newTask]);
    setNewTask("");
  }

  function deleteTask(index) {
    const updatedTasks = addTask.filter((_, i) => i !== index);
    setAddTask(updatedTasks);
  }

  function deleteAll() {
    setAddTask([]);
  }

  const [darkMode, setDarkMode] = useState(false);

  return (
    <Container
      style={{
        backgroundColor: darkMode ? "#211f1f" : "white",
        color: darkMode ? "white" : "black",
        minHeight: "100vh",
        padding: "20px",
        transition: " 0.3s",
      }}
    >
      <span>
        {darkMode ? "Switch to Light Mode =>" : "Switch to Dark Mode=>"}
      </span>

      <button
        style={{ borderRadius: "50px", border: "none", backgroundColor: "red" }}
        onClick={() => setDarkMode(!darkMode)}
      >
        Change Mode
      </button>
      <h1>Count number {count}</h1>
      <button onClick={increment}>+</button>
      <button onClick={decrement}>-</button>
      <button onClick={reset}>Reset</button>
      <br />
      <br />

      <input
        type="text"
        placeholder="Your name"
        onChange={(e) => setName(e.target.value)}
        value={name}
      />
      <p>Xush kelibsiz {name ? name : "Mehmon"}! </p>

      <br />
      <br />

      <input
        type="text"
        placeholder="Todo-list"
        value={newTask}
        onChange={(e) => setNewTask(e.target.value)} //inputda o'zgarish bo'lganda setNewtaskga saqla va u newtaskga saqlaydi
      />
      <button onClick={addtask}>Add</button>

      <ul>
        {addTask.map((task, index) => (
          <li key={index}>
            {task}
            <button onClick={() => deleteTask(index)}>🗑️</button>
          </li>
        ))}
      </ul>
      <button onClick={deleteAll}>Delete All</button>
    </Container>
  );
};

export default Others1;
