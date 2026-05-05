import React from 'react'
import './TaskCard.css'

/*
  TaskCard
  --------------------------------------------------
  - Represents a single task inside a status column.
  - Supports:
      • Inline editing of task name
      • Deleting the task
      • Removing individual categories
  - Uses a hidden textarea overlay for editing.
*/

export const TaskCard = ({ task, index, deleteTask, update, deleteCategory }) => {
  
  // When clicking the task title (h3), focus the hidden textarea
  function showNameEdit(e) {
    e.target.nextSibling.focus()
  }

  // Move caret to the end when textarea is focused
  function moveCaretAtEnd(e) {
    const temp = e.target.value
    e.target.value = ''
    e.target.value = temp
  }

  // Prevent Enter from creating a new line — blur instead
  function handleKeyDown(e) {
    if (e.key === 'Enter') {
      e.preventDefault()
      e.target.blur()
    }
  }

  return (
    <li className="task">
      {/* Task title (click to edit) */}
      <h3 onClick={showNameEdit}>
        {task.name}
        <i className="fa-regular fa-pen-to-square"></i>
      </h3>

      {/* Hidden textarea for inline editing */}
      <textarea
        className="task-name"
        value={task.name}
        onChange={(e) => update(e, index)}
        onFocus={moveCaretAtEnd}
        onKeyDown={handleKeyDown}
      ></textarea>

      {/* Category list */}
      <ul>
        {task.categories.map((category, catIndex) => (
          <li
            key={catIndex}
            className="category"
            onClick={() => deleteCategory(index, catIndex)}
          >
            {category}
            <i className="fa-solid fa-xmark"></i>
          </li>
        ))}
      </ul>

      {/* Delete task button */}
      <button
        className="delete"
        onClick={() => deleteTask(task.name)}
      >
        <i className="fa-solid fa-trash-can"></i>
      </button>
    </li>
  )
}
