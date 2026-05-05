import React, {
    useState
} from 'react'
import {
    StatusColumn
} from './StatusColumn'
import {
    CategoryButton
} from './CategoryButton'
import {
    Form
} from './Form'
import {
    Header
} from './Header'
import './TaskManager.css'

/*
  TaskManager
  --------------------------------------------------
  - This component coordinates the entire UI and state of the task manager.
  - Manages:
      • Task list
      • New task creation
      • Category selection
  - Renders:
      • Header
      • Sidebar with form
      • Three status columns
*/

export const TaskManager = () => {

    // Initial task list
    const [tasks, setTasks] = useState([{
            name: 'Build UI for search',
            categories: ['Meetings', 'Design', 'Client work'],
            status: 'Todo'
        },
        {
            name: 'Design settings and search pages',
            categories: ['Coding', 'Planning & Strategy', 'Emails & Communication'],
            status: 'Doing'
        },
        {
            name: 'Review results of usability tests',
            categories: ['Reporting', 'Documentation', 'Client work', 'Research'],
            status: 'Done'
        }
    ])

    // Controlled form state for creating a new task
    const [newTask, setNewTask] = useState({
        name: '',
        categories: [],
        status: 'Todo'
    })

    // Update text fields (task name, status)
    function addTaskInfo(event, key) {
        setNewTask({
            ...newTask,
            [key]: event.target.value
        })
    }

    // Add/remove categories from the new task
    function addTaskCategories(event) {
        event.preventDefault()
        const value = event.target.value

        if (!newTask.categories.includes(value)) {
            setNewTask({
                ...newTask,
                categories: [...newTask.categories, value]
            })
        } else {
            setNewTask({
                ...newTask,
                categories: newTask.categories.filter((c) => c !== value)
            })
        }
    }

    // Validate and add a new task
    function addNewTask(event) {
        event.preventDefault()

        if (newTask.name && newTask.categories.length > 0 && newTask.status) {
            setTasks([...tasks, newTask])
            setNewTask({
                name: '',
                categories: [],
                status: 'Todo'
            })
        }
    }

    // Helper to check if a category is selected
    function isSelected(value) {
        return newTask.categories.includes(value)
    }

    return ( <
        div > {
            /* Header */
        } <
        Header / >

        <
        div className = "main-content" > {
            /* Sidebar with task creation form */
        } <
        aside >
        <
        Form addNewTask = {
            addNewTask
        }
        newTask = {
            newTask
        }
        addTaskInfo = {
            addTaskInfo
        } >
        <
        CategoryButton value = "Meetings"
        isSelected = {
            isSelected
        }
        addTaskCategories = {
            addTaskCategories
        }
        /> <
        CategoryButton value = "Emails & Comunication"
        isSelected = {
            isSelected
        }
        addTaskCategories = {
            addTaskCategories
        }
        /> <
        CategoryButton value = "Planning & Strategy"
        isSelected = {
            isSelected
        }
        addTaskCategories = {
            addTaskCategories
        }
        /> <
        CategoryButton value = "Research"
        isSelected = {
            isSelected
        }
        addTaskCategories = {
            addTaskCategories
        }
        /> <
        CategoryButton value = "Documentation"
        isSelected = {
            isSelected
        }
        addTaskCategories = {
            addTaskCategories
        }
        /> <
        CategoryButton value = "Development / Coding"
        isSelected = {
            isSelected
        }
        addTaskCategories = {
            addTaskCategories
        }
        /> <
        CategoryButton value = "Design"
        isSelected = {
            isSelected
        }
        addTaskCategories = {
            addTaskCategories
        }
        /> <
        CategoryButton value = "Client work"
        isSelected = {
            isSelected
        }
        addTaskCategories = {
            addTaskCategories
        }
        /> <
        CategoryButton value = "Reporting"
        isSelected = {
            isSelected
        }
        addTaskCategories = {
            addTaskCategories
        }
        /> <
        CategoryButton value = "Follow-ups"
        isSelected = {
            isSelected
        }
        addTaskCategories = {
            addTaskCategories
        }
        /> < /
        Form > <
        /aside>

        {
            /* Main board with status columns */
        } <
        main >
        <
        StatusColumn tasks = {
            tasks
        }
        status = "Todo" / >
        <
        StatusColumn tasks = {
            tasks
        }
        status = "Doing" / >
        <
        StatusColumn tasks = {
            tasks
        }
        status = "Done" / >
        <
        /main> < /
        div > <
        /div>
    )
}