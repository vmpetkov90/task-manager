import React from 'react'
import './StatusButton.css'

/*
  StatusButton
  --------------------------------------------------
  - Represents a single status option inside the dropdown.
  - Clicking it updates the task's status (Todo / Doing / Done).
  - Styling and hover effects are handled in StatusButton.css.
*/

export const StatusButton = ({ value, addTaskInfo }) => {
  return (
    <button
      className="status-button"
      value={value}
      onClick={(e) => addTaskInfo(e, 'status')}
    >
      {value}
    </button>
  )
}
