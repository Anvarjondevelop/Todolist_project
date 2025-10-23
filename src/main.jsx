import { createRoot } from "react-dom/client";
import { BrowserRouter, Routes, Route } from "react-router-dom";

import "./index.css";
import Home from "./Home/home.jsx";
import TodoList2 from "./TodoList2/todolist2.jsx";
import TodoList3 from "./TodoList3/todolist3.jsx";
import Others1 from "./Others/others.jsx";
import TodoList from "./todolist/Todolist1.jsx";

createRoot(document.getElementById("root")).render(
  <BrowserRouter>
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/home" element={<Home />} />
      <Route path="/todolist" element={<TodoList />} />
      <Route path="/todolist2" element={<TodoList2 />} />
      <Route path="/todolist3" element={<TodoList3 />} />
      <Route path="/others" element={<Others1 />} />
    </Routes>
  </BrowserRouter>
);
