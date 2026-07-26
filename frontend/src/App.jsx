import { useEffect, useState } from "react";

function App() {
  const [todos, setTodos] = useState([]);

  // パートA：取得（GET）
  useEffect(() => {
    fetch("https://jsonplaceholder.typicode.com/todos")
      .then((res) => res.json())
      .then((data) => {
        setTodos(data.slice(0, 5)); // 先頭5件だけ
      });
  }, []);

  // パートB：送信（POST）
  const handleAdd = () => {
    fetch("https://jsonplaceholder.typicode.com/todos", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        title: "新しいToDo",
        completed: false,
        userId: 1,
      }),
    })
      .then((res) => res.json())
      .then((newTodo) => {
        // 一覧の先頭に追加
        setTodos([newTodo, ...todos]);
      });
  };

  return (
    <div>
      <h2>ToDo一覧</h2>

      <ul>
        {todos.map((todo) => (
          <li key={todo.id}>{todo.title}</li>
        ))}
      </ul>

      <button onClick={handleAdd}>追加</button>
    </div>
  );
}

export default App;