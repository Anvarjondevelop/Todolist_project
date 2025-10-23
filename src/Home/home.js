import styled from "styled-components";
import nftImage from "../assets/todolist.jpeg";

export const HomeFrame = styled.div`
  display: flex;
  width: 100%;
  min-width: 1370px;
  margin: 0 auto;
  box-sizing: border-box;
  height: 100vh;
`;

export const Container = styled.div`
  background: url(${nftImage});
  background-repeat: no-repeat;
  background-position: center;
  background-size: cover;
  width: 100%;
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  margin: 0 auto;
  height: 100vh;
  h1 {
    font-size: 80px;
  }
`;
export const Image1 = styled.img`
  width: 200px;
  height: 200px;
`;

export const Linkss = styled.div`
  display: flex;
  gap: 40px;
  cursor: pointer;
  div {
    display: flex;
    justify-content: center;
    align-items: center;
    width: 250px;
    height: 50px;
    font-size: 30px;
    background-color: white;
    border-radius: 20px;

    :hover {
      font-size: 31px;
      opacity: 0.8;
    }
  }
`;
