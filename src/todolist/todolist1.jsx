import React, { useState } from "react";
import { Wrapper } from "./todolist1js";
import { MainWrapper } from "./todolist1js";
import { InputWrapper } from "./todolist1js";
import { ListWrapper } from "./todolist1js";
import { Link } from "react-router-dom";

const TodoList = () => {
  const [text, setText] = useState("");
  const [addText, setAddText] = useState([]);

  function Addtext() {
    if (text.trim() == "") return;
    setAddText([...addText, text]);
    setText("");
  }

  function removeText(index) {
    const selectedtext = addText.filter((_, i) => i !== index);
    setAddText(selectedtext);
  }

  function DeleteAll() {
    setAddText([]);
  }

  return (
    <MainWrapper>
      <h1>Just Do it</h1>
      <Wrapper>
        <InputWrapper>
          <input
            type="text"
            placeholder="type your do list.."
            value={text}
            onChange={(e) => setText(e.target.value)}
          />
          <button onClick={Addtext}>➕</button>
        </InputWrapper>

        <ListWrapper>
          <ul>
            {addText.map((t, index) => (
              <li
                key={index}
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  gap: "15px",
                  marginTop: "10px",
                }}
              >
                {t} <button onClick={() => removeText(index)}>🗑️</button>
              </li>
            ))}
          </ul>
        </ListWrapper>
        {addText.length > 0 && (
          <button
            onClick={DeleteAll}
            style={{
              marginLeft: "10px",
              backgroundColor: "red",
              color: "white",
              border: "none",
              padding: "5px 10px",
              borderRadius: "5px",
              cursor: "pointer",
            }}
          >
            🗑 Delete All
          </button>
        )}
      </Wrapper>
      <div style={{ fontSize: "30px" }}>
        <Link to="/"> 🔙 </Link>
      </div>
    </MainWrapper>
  );
};

export default TodoList;
