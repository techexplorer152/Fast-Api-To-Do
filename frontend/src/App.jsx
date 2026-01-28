import { useEffect, useState } from "react";
import {
  getTodos,
  createTodo,
  editTodo,
  deleteTodo,
  checkTodo
} from "./todoService";
import "./App.css";

function App() {
  const [todos, setTodos] = useState([]);
  const [newItem, setNewItem] = useState("");

  useEffect(() => {
    fetchTodos();
  }, []);

  async function fetchTodos() {
    const data = await getTodos();
    setTodos(data);
  }

  async function addTodo() {
    if (!newItem) return;
    await createTodo(newItem);
    setNewItem("");
    fetchTodos();
  }

  async function toggleCheck(todo) {
    await checkTodo(todo._id, !todo.check);
    fetchTodos();
  }

  async function removeTodo(id) {
    await deleteTodo(id);
    fetchTodos();
  }

  async function editTodoPrompt(todo) {
    const newItemText = prompt("Edit task:", todo.item);
    if (newItemText) {
      await editTodo(todo._id, newItemText); // sends { item: newItemText }
      fetchTodos();
    }
  }

  return (
    <div className="App">
      <h1>My ToDo List</h1>

      <div className="input-group">
        <input
          type="text"
          value={newItem}
          onChange={(e) => setNewItem(e.target.value)}
          placeholder="New task..."
        />
        <button onClick={addTodo}>Add</button>
      </div>

      <ul>
        {todos.map((todo) => (
          <li key={todo._id} className={todo.check ? "checked" : ""}>
            <input
              type="checkbox"
              checked={todo.check}
              onChange={() => toggleCheck(todo)}
            />
            <span>{todo.item}</span>
            <div className="actions">
              <button onClick={() => editTodoPrompt(todo)}>Edit</button>
              <button onClick={() => removeTodo(todo._id)}>Delete</button>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default App;
