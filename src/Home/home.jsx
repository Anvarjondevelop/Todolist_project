import React from "react";
import { Link } from "react-router-dom";
import { Container, HomeFrame, Image1, Linkss } from "./home";
import Image from "../assets/gtodo-todo-list-icon.png";

const Home = () => {
  return (
    <HomeFrame>
      <Container style={{ textDecoration: "none" }}>
        <Link to="/home">
          <Image1 src={Image} />
        </Link>

        <h1> Choose Todo List </h1>

        <Linkss>
          <br />

          <div>
            <Link to="/todolist">Todo List 1</Link>
          </div>
          <div>
            <Link to="/todolist2">Todo List 2</Link>
          </div>
          <div>
            <Link to="/todolist3">Todo List 3</Link>
          </div>
          <div>
            <Link to="/others">Others</Link>
          </div>
        </Linkss>
      </Container>
    </HomeFrame>
  );
};

export default Home;
