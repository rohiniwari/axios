
import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import { getTodoById } from "../api/todoService";

function TodoDetails() {
  const { id } = useParams();
  const [todo, setTodo] = useState(null);

  useEffect(() => {
    getTodoById(id).then(setTodo);
  }, [id]);

  if (!todo) return <div className="container">Loading...</div>;

  return (
    <div className="container">
      <h2>Todo Details</h2>
      <p><strong>ID:</strong> {todo.id}</p>
      <p><strong>Title:</strong> {todo.title}</p>
      <p><strong>Status:</strong> {todo.completed ? "Completed" : "Pending"}</p>

      <Link to="/" className="back-link">⬅ Back to Todos</Link>
    </div>
  );
}

export default TodoDetails;
