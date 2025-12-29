import React from 'react';

const TaskForm = () => {
  return (
    <div>
      <header className="app_header">
        <form action="form">
          <input type="text" className="task_input" placeholder="Enter task" />
          <div className="task_form_bottom_line">
            <button className="tag">HTML</button>
            <button className="tag">CSS</button>
            <button className="tag">JavaScript</button>
            <button className="tag">TypeScript</button>
            <button className="tag">React</button>
            <select name="task_status" id="task_status" className="task_status">
              <option value="todo">To do</option>
              <option value="doing">Doing</option>
              <option value="done">Done</option>
            </select>
            <button type="submit" className="task_submit">
              Add task
            </button>
          </div>
        </form>
      </header>
    </div>
  );
};

export default TaskForm;
