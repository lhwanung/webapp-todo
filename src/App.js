import { useState } from 'react';
import './App.css';

function App() {
  const [todos, setTodos] = useState([]);
  const [inputValue, setInputValue] = useState("");

  const handleInputChange = (e) => {
    setInputValue(e.target.value);
  }
  const handleSubmit = (e) => {
    e.preventDefault();
    if(inputValue.trim() == "") return;
    const newToDo = {
      id: Date.now(),
      text: inputValue,
      completed: false
    };

    setTodos([...todos, newToDo]);
    setInputValue("");

    console.log(todos);
  }

  const deleteItem = (id) => {
    setTodos(todos.filter(todo => todo.id !== id));
  }

  const toggleTodo = id => {
    const updated = todos.map(
      todo => todo.id === id ? {...todo, completed: !todo.completed} : todo
    )
    setTodos(updated);
  }

  return (
    <div className="App">
      <h1>ToDo APP</h1>
      <div className="inputArea">
        <input type="text" value={inputValue} onChange={handleInputChange}/>
        <button onClick={handleSubmit}>확인</button>
      </div>
      <ul>
        {todos.map(todo =>
          <li key={todo.id}>
            <input type="checkbox" checked={todo.completed}
              onChange={() => toggleTodo(todo.id)}/>
            <span style = {{textDecoration: todo.completed ? "line-through" : "none"}}>
              {todo.text}
            </span>
            <button onClick={() => deleteItem(todo.id)}>삭제</button>
          </li>
        )}
      </ul>
    </div>
  );
}

export default App;
