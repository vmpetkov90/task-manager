import React from 'react'
import { TaskCard } from './TaskCard'
import './StatusColumn.css'

/*
  StatusColumn
  --------------------------------------------------
  - Represents one column in the task board (Todo / Doing / Done).
  - Displays tasks filtered by status.
  - Handles task deletion, renaming, and category removal.
*/

export const StatusColumn = ({ setTasks, status, tasks, filtered }) => {
  
  // Count how many tasks belong to this status
  const taskCount = tasks.filter(task => task.status === status).length

  // Remove a task by name
  function deleteTask(name) {
    setTasks(tasks.filter(task => task.name !== name))
  }

  // Update a task's name (inline editing)
  function update(e, index) {
    setTasks(
      tasks.map((task, i) =>
        i === index ? { ...task, name: e.target.value } : task
      )
    )
  }

  // Remove a category from a specific task
  function deleteCategory(taskIndex, categoryIndex) {
    setTasks(prev =>
      prev.map((task, i) =>
        i === taskIndex
          ? {
              ...task,
              categories: task.categories.filter((_, index) => index !== categoryIndex)
            }
          : task
      )
    )
  }

  return (
    <section>
      {/* Column title + bullet indicator */}
      <h2>
        <span className="bullet" id={'bullet-' + status.toLowerCase()}></span>
        {status} ({taskCount})
      </h2>

      {/* Task list */}
      <ul>
        {filtered.map((task, index) =>
          task.status === status ? (
            <TaskCard
              key={index}
              task={task}
              index={index}
              deleteTask={deleteTask}
              update={update}
              deleteCategory={deleteCategory}
            />
          ) : null
        )}
      </ul>
    </section>
  )
}
