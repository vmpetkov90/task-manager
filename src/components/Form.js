import React from 'react'
import './Form.css'

/*
  Form Component
  --------------------------------------------------
  - Handles creation of a new task.
  - Contains the task name input + dynamic children
    (category buttons + status dropdown).
  - Submits the new task through addNewTask().
*/

export const Form = ({ addNewTask, newTask, addTaskInfo, children }) => {
  return (
    <div>
      <form>
        {/* Task name input (controlled) */}
        <input
          className="taskName"
          value={newTask.name}
          type="text"
          placeholder="Task name"
          onChange={(e) => addTaskInfo(e, 'name')}
        />

        {/* Injected children:
            - Category buttons
            - Status dropdown
        */}
        {children}

        {/* Submit button */}
        <button
          id="submit-button"
          onClick={(e) => addNewTask(e)}
        >
          Add Task
        </button>
      </form>
    </div>
  )
}
