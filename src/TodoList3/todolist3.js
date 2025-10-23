import styled from "styled-components";

export const MainWrapper = styled.div`
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  min-height: 100vh;
  padding: 20px;

  background: ${({ themeMode }) =>
    themeMode === "dark"
      ? "linear-gradient(270deg, #0f2027, #203a43, #2c5364)"
      : "linear-gradient(270deg, #ff9a9e, #fad0c4, #a1c4fd, #c2e9fb)"};
  background-size: 800% 800%;
  animation: gradientAnimation 12s ease infinite;

  @keyframes gradientAnimation {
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

export const TodoContainer = styled.div`
  width: 100%;
  max-width: 450px;
  background: ${({ themeMode }) =>
    themeMode === "dark" ? "rgba(0,0,0,0.35)" : "rgba(255,255,255,0.25)"};
  backdrop-filter: blur(15px);
  border-radius: 20px;
  padding: 30px 25px;
  box-shadow: 0 8px 32px rgba(31, 38, 135, 0.37);
`;

export const TodoInputArea = styled.div`
  display: flex;
  margin-bottom: 20px;

  input {
    flex: 1;
    padding: 12px 15px;
    border-radius: 25px 0 0 25px;
    border: none;
    outline: none;
    font-size: 18px;
    background: ${({ themeMode }) =>
      themeMode === "dark" ? "rgba(255,255,255,0.1)" : "rgba(255,255,255,0.8)"};
    color: ${({ themeMode }) => (themeMode === "dark" ? "#fff" : "#000")};
  }

  button {
    padding: 0 20px;
    border-radius: 0 25px 25px 0;
    border: none;
    background: ${({ themeMode }) =>
      themeMode === "dark" ? "#667eea" : "#4facfe"};
    color: white;
    font-size: 20px;
    cursor: pointer;
    transition: all 0.3s;

    &:disabled {
      opacity: 0.5;
      cursor: not-allowed;
    }

    &:hover:not(:disabled) {
      transform: scale(1.05);
    }
  }
`;

export const TodoItem = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  background: ${({ themeMode }) =>
    themeMode === "dark" ? "rgba(255,255,255,0.1)" : "rgba(255,255,255,0.3)"};
  border-radius: 12px;
  padding: 10px 15px;
  margin-bottom: 12px;
  font-size: 18px;
  color: ${({ themeMode }) => (themeMode === "dark" ? "#fff" : "#000")};

  &:hover {
    background: ${({ themeMode }) =>
      themeMode === "dark"
        ? "rgba(255,255,255,0.2)"
        : "rgba(255,255,255,0.45)"};
  }

  button {
    border: none;
    background: none;
    font-size: 18px;
    cursor: pointer;
    margin-left: 10px;
    transition: all 0.2s;
    &:hover {
      transform: scale(1.2);
    }
  }
`;

export const ThemeToggleBtn = styled.button`
  margin-top: 20px;
  background: none;
  border: 2px solid
    ${({ themeMode }) => (themeMode === "dark" ? "#fff" : "#333")};
  border-radius: 10px;
  color: ${({ themeMode }) => (themeMode === "dark" ? "#fff" : "#333")};
  padding: 6px 12px;
  cursor: pointer;
  font-weight: bold;
  transition: all 0.3s;

  &:hover {
    background: ${({ themeMode }) => (themeMode === "dark" ? "#fff" : "#333")};
    color: ${({ themeMode }) => (themeMode === "dark" ? "#000" : "#fff")};
  }
`;
