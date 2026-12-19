
import React, { useState } from "react";

function ToDoList() {

  const [Tasks, setTasks] = useState(["bath", "eat", "ready"]);
  const [newTask, setNewTask] = useState("");

  function HandleChange(event) {
    setNewTask(event.target.value);
  }

  function addTask() {
    if (newTask.trim() !== "") {
      setTasks(t => [...t, newTask]);
      setNewTask("");
    }
  }

  function removeTask(index) {
    setTasks(t => t.filter((_, i) => i !== index));
  }

  function MoveUp(index) {
    if (index > 0) {
      const updatedTasks = [...Tasks];

      [updatedTasks[index], updatedTasks[index - 1]] =
      [updatedTasks[index - 1], updatedTasks[index]];

      setTasks(updatedTasks);
    }
  }

  function MoveDown(index) {
    if (index < Tasks.length - 1) {
      const updatedTasks = [...Tasks];

      [updatedTasks[index], updatedTasks[index + 1]] =
      [updatedTasks[index + 1], updatedTasks[index]];

      setTasks(updatedTasks);
    }
  }

  return (
    <>
      <div className="to-do-list">

        <h1>To-Do-List</h1>

        <div>
          <input
            type="text"
            placeholder="Enter a task"
            value={newTask}
            onChange={HandleChange}
          />

          <button className="Add-button" onClick={addTask}>
            Add
          </button>
        </div>

      </div>

      <ol>
        {Tasks.map((task, index) => (
          <li key={index}>

            <span className="task">{task}</span>

            <button
              className="delete-button"
              onClick={() => removeTask(index)}
            >
              Delete
            </button>

            <button
              className="up-button"
              onClick={() => MoveUp(index)}
            >
              MoveUp
            </button>

            <button
              className="down-button"
              onClick={() => MoveDown(index)}
            >
              MoveDown
            </button>

          </li>
        ))}
      </ol>
    </>
  );
}

export default ToDoList;
