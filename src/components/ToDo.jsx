import React, { useState } from "react";

function ToDo() {
  const [numTasks, setNumTasks] = useState(0);
  const [input, setInput] = useState("");
  const tasks = ["Task 1", "Task 2", "Task 3"];

  const handleClick = () => {
    setNumTasks(numTasks + 1);
    console.log(`Task is about to be added. ${numTasks}`);
  };

  const handleChange = (event) => {
    setInput(event.target.value);
  };
  return (
    <>
      <h1>Tasks: {numTasks} </h1>
      <input type="text" onChange={handleChange} />
      <button onClick={handleClick} value="Add task button">
        Add Task
      </button>
      <h1>{input}</h1>
      <ul>
        {tasks.map((task) => (
          <li key={task}>{task}</li>
        ))}
      </ul>
    </>
  );
}

export default ToDo;

/* function ToDo() {
  const tasks = 21;
  const hideButton = false;

  const countTasks = () => {
    return tasks === 0 ? "No tasks at the moment." : `Tasks: ${tasks}`;
  };
  return (
    <>
      <h1>{countTasks()}</h1>
      <button disabled={hideButton}>Add Task</button>
    </>
  );
} */
