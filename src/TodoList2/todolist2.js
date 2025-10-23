import styled from "styled-components";

export const TodoMainWrap = styled.div`
  display: flex;
  flex-direction: column;

  justify-content: center;
  align-items: center;
  width: 1370;
  height: 100vh;
  background: linear-gradient(270deg, #ff9a9e, #fad0c4, #a1c4fd, #c2e9fb);
  background-size: 800% 800%;
  animation: gradientMove 10s ease infinite;
  background-attachment: fixed;
  background-size: cover;

  @keyframes gradientMove {
    0% {
      background-position: 0% 50%;
    }
    50% {
      background-position: 100% 50%;
    }
    100% {
      background-position: 0% 50%;
    }
  }
`;
export const TodoWrap = styled.div`
  min-width: 350px;
  min-height: 50px;

  background: linear-gradient(135deg, #89f7fe, #66a6ff);
  border-radius: 10px;
  box-shadow: 0 8px 32px rgba(31, 38, 135, 0.37);

  display: flex;
  flex-direction: column;
  margin: 0 auto;
  padding: 30px 40px;
`;
export const InputWrap = styled.div`
  display: flex;
  justify-content: center;
  align-items: center;
  input {
    padding-left: 15px;
    font-size: 35px;
    height: 40px;
    border-bottom-left-radius: 25px;
    border-top-left-radius: 25px;
    border: none;
    outline: none;
  }
  button {
    height: 44px;
    border-top-right-radius: 25px;
    border-bottom-right-radius: 25px;
    background-color: green;
  }
  span {
    font-size: 15px;
  }
`;

export const ListItemWrap = styled.div`
  width: 500px;
  display: flex;
  margin-top: 10px;
  li {
    font-size: 30px;
  }
  button {
  }
`;
