import React, { useState } from "react";
import { InputWrap, ListItemWrap, TodoMainWrap, TodoWrap } from "./todolist2";
import { Link } from "react-router-dom";

const TodoList2 = () => {
  const [task, setTask] = useState("");
  const [add, setAdd] = useState([]);

  function Addtask() {
    if (task.trim() == "") return;
    setAdd([...add, task]);
    setTask("");
  }

  function Delete(index) {
    const deleted = add.filter((_, i) => i !== index);
    setAdd(deleted);
  }
  function DeleteAll() {
    setAdd([]);
  }

  return (
    <>
      <TodoMainWrap>
        <TodoWrap>
          <InputWrap>
            <input
              type="text"
              placeholder="to do list..."
              value={task}
              onChange={(e) => setTask(e.target.value)}
            />
            <button onClick={Addtask}>
              <span>Add list</span>
            </button>
            <button onClick={DeleteAll} style={{ backgroundColor: "red" }}>
              <span>Delete All</span>
            </button>
          </InputWrap>
          <ListItemWrap>
            <ul>
              {add.map((t, index) => (
                <li key={index}>
                  {t}{" "}
                  <button
                    onClick={() => Delete(index)}
                    style={{ backgroundColor: "red" }}
                  >
                    Delete
                  </button>
                </li>
              ))}
            </ul>
          </ListItemWrap>
        </TodoWrap>
        <div style={{ fontSize: "30px" }}>
          <Link to="/"> 🔙 </Link>
        </div>
      </TodoMainWrap>
    </>
  );
};

export default TodoList2;
