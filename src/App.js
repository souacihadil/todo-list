import logo from './logo.svg';
import './App.css';
import React, { useState } from "react";

function App() {
  // const for registering tasks
  const [tasks, setTasks] = useState([]);
  // register text input by the user
  const [newTask, setNewTask] = useState("");

  // function of compluted tasks
  const toggleComplete = (index) => {
    const newTasks = [...tasks];
    newTasks[index].completed = !newTasks[index].completed;
    setTasks(newTasks);
  };

  //function of delete tasks
  const deleteTask = (index) => {
    const newTasks = tasks.filter((_, i) => i !== index);
    setTasks(newTasks);
  };

  return (
    <div className="App">
      <h2>TO DO List</h2>

      <input
        value={newTask}
        onChange={(e) => setNewTask(e.target.value)}
      />

      <button
        onClick={() => {
          if (newTask.trim() !== "") {      
            setTasks([...tasks, { text: newTask, completed: false }]);  
            setNewTask("");                  
          }
        }}
      >
        Add
      </button>

      <ul>
        {tasks.map((task, index) => (
          <li key={index}>
            
            <span
              style={{ textDecoration: task.completed ? "line-through" : "none", cursor: "pointer" }}
              onClick={() => toggleComplete(index)}
            >
              {task.text}
            </span>
            
            
            <button onClick={() => deleteTask(index)} style={{ marginLeft: "10px" }}>
              X
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default App;


