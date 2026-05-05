import React, { useState, useEffect } from 'react'
import { StatusColumn } from './components/StatusColumn'
import { CategoryButton } from './components/CategoryButton'
import { Form } from './components/Form'
import { Header } from './components/Header'
import { StatusButton } from './components/StatusButton'
import './App.css'

function App() {
  // Load tasks from localStorage or fall back to default tasks
  const prevTasks = localStorage.getItem('prevTasks')
  const initialTasks = prevTasks
    ? JSON.parse(prevTasks)
    : [
        {
          name: 'Build UI for search',
          categories: ['Meetings', 'Design', 'Client work'],
          status: 'Todo'
        },
        {
          name: 'Design settings and search pages asda',
          categories: ['Coding', 'Planning & Strategy', 'Emails & Communication'],
          status: 'Doing'
        },
        {
          name: 'Review results of usability tests',
          categories: ['Reporting', 'Documentation', 'Client work', 'Research'],
          status: 'Done'
        }
      ]

  // Main task list state
  const [tasks, setTasks] = useState(initialTasks)

  // Persist tasks to localStorage whenever they change
  useEffect(() => {
    localStorage.setItem('prevTasks', JSON.stringify(tasks))
  }, [tasks])

  // Search query for filtering tasks
  const [query, setQuery] = useState('')

  // Controlled form state for creating a new task
  const [newTask, setNewTask] = useState({
    name: '',
    categories: [],
    status: 'Todo'
  })

  // Updates text fields (task name, status)
  function addTaskInfo(event, key) {
    event.preventDefault()
    setNewTask({ ...newTask, [key]: event.target.value })
  }

  // Adds or removes categories from the new task
  function addTaskCategories(event) {
    event.preventDefault()

    const value = event.target.value

    // If category is not selected → add it
    if (!newTask.categories.includes(value)) {
      setNewTask({
        ...newTask,
        categories: [...newTask.categories, value]
      })
    } else {
      // If category is selected → remove it
      setNewTask({
        ...newTask,
        categories: newTask.categories.filter((c) => c !== value)
      })
    }
  }

  // Validates and adds a new task
  function addNewTask(event) {
    event.preventDefault()

    if (newTask.name && newTask.categories.length > 0 && newTask.status) {
      setTasks([...tasks, newTask])
      setNewTask({ name: '', categories: [], status: 'Todo' })
    }
  }

  // Helper to check if a category is selected
  function isSelected(value) {
    return newTask.categories.includes(value)
  }


  // Opens/closes the custom dropdown (status selector)
  // (Note: could be improved with React state instead of DOM manipulation)
  function toggleSelect() {
    const element = document.querySelector('.select')
    element.classList.toggle('open')
  }

  // Filter tasks based on search query
  const filtered = tasks.filter((task) =>
    task.name.toLowerCase().includes(query.toLowerCase())
  )

  return (
    <div id="wrapper">
      {/* Header with search */}
      <Header query={query} setQuery={setQuery} />

      <div className="main-content">
        {/* Sidebar with form for creating new tasks */}
        <aside>
          <Form addNewTask={addNewTask} newTask={newTask} addTaskInfo={addTaskInfo}>
            {/* Category selection buttons */}
            <div>
              <CategoryButton value="Meetings" isSelected={isSelected} addTaskCategories={addTaskCategories} />
              <CategoryButton value="Emails" isSelected={isSelected} addTaskCategories={addTaskCategories} />
              <CategoryButton value="Planning" isSelected={isSelected} addTaskCategories={addTaskCategories} />
              <CategoryButton value="Research" isSelected={isSelected} addTaskCategories={addTaskCategories} />
              <CategoryButton value="Coding" isSelected={isSelected} addTaskCategories={addTaskCategories} />
              <CategoryButton value="Design" isSelected={isSelected} addTaskCategories={addTaskCategories} />
              <CategoryButton value="Client work" isSelected={isSelected} addTaskCategories={addTaskCategories} />
              <CategoryButton value="Reporting" isSelected={isSelected} addTaskCategories={addTaskCategories} />
              <CategoryButton value="Follow-ups" isSelected={isSelected} addTaskCategories={addTaskCategories} />
              <CategoryButton value="Documentation" isSelected={isSelected} addTaskCategories={addTaskCategories} />
            </div>

            {/* Custom dropdown for selecting task status */}
            <div className="select">
              <div className="input-container">
                <input type="text" readOnly value={newTask.status} onClick={toggleSelect} />
                <i className="fa-solid fa-angle-down"></i>
              </div>

              <div className="dropdown">
                <ul onClick={toggleSelect}>
                  <li>
                    <StatusButton value="Todo" addTaskInfo={addTaskInfo} />
                  </li>
                  <li>
                    <StatusButton value="Doing" addTaskInfo={addTaskInfo} />
                  </li>
                  <li>
                    <StatusButton value="Done" addTaskInfo={addTaskInfo} />
                  </li>
                </ul>
              </div>
            </div>
          </Form>
        </aside>

        {/* Main board with columns for each status */}
        <main>
          <StatusColumn filtered={filtered} tasks={tasks} setTasks={setTasks} status="Todo" />
          <StatusColumn filtered={filtered} tasks={tasks} setTasks={setTasks} status="Doing" />
          <StatusColumn filtered={filtered} tasks={tasks} setTasks={setTasks} status="Done" />
        </main>
      </div>
    </div>
  )
}

export default App
