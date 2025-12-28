
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { getTodos } from "../api/todoService";

function TodoList() {
  const [todos, setTodos] = useState([]);

  useEffect(() => {
    getTodos().then(setTodos);
  }, []);

  return (
    <div className="container">
      <h1>📝 Todo List</h1>
      <ul className="todo-list">
        {todos.slice(0, 20).map((todo) => (
          <li key={todo.id} className="todo-item">
            <Link to={`/todo/${todo.id}`}>
              {todo.title}
            </Link>
            <span className={todo.completed ? "done" : "pending"}>
              {todo.completed ? "Completed" : "Pending"}
            </span>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default TodoList;
