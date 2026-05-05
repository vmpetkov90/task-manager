# 🗂️ Task Manager — React + Vite + Custom CSS

![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)
![React](https://img.shields.io/badge/React-20232A?style=for-the-badge&logo=react&logoColor=61DAFB)
![Vite](https://img.shields.io/badge/Vite-563D7C?style=for-the-badge&logo=vite&logoColor=yellow)
![CSS](https://img.shields.io/badge/CSS-1572B6?style=for-the-badge&logo=css3&logoColor=white)
![Vercel](https://img.shields.io/badge/Deployed%20on-Vercel-black?style=for-the-badge&logo=vercel)

A clean and intuitive **Task Manager / Kanban Board** built with **React**, **Vite**, and **custom CSS**.  
Create tasks, assign categories, choose a status, edit inline, remove categories, delete tasks, and organize your workflow visually.

---

## 🌐 Live Demo

🔗 **https://task-manager-zeta-one-44.vercel.app/**

---

## 🚀 Features

- **Three‑Column Kanban Board**  
  Organizes tasks into:
  - Todo  
  - Doing  
  - Done  

- **Task Creation Panel**  
  Add tasks with:
  - Name  
  - Multiple categories  
  - Status selection (custom dropdown)

- **Inline Editing**  
  Click a task name to edit it directly using a hidden textarea overlay.

- **Category Management**  
  - Add/remove categories when creating a task  
  - Remove categories from existing tasks with one click

- **Task Deletion**  
  Remove tasks instantly from any column.

- **Search Functionality**
  Filter tasks by name in real time.

- **LocalStorage Persistence**
  Automatically saves and restores tasks.

- **Reusable Components**  
  Clean architecture using:
  - `<Header />`
  - `<Form />`
  - `<CategoryButton />`
  - `<StatusButton />`
  - `<StatusColumn />`
  - `<TaskCard />`

---

## 🧩 Component Structure

### **`App.jsx` / `TaskManager.jsx`**
- Coordinates the entire UI  
- Manages:
  - Task list  
  - New task creation  
  - Category selection  
  - Search
  - LocalStorage sync
- Renders:
  - Header  
  - Sidebar form  
  - Three status columns  

---

### **`Header.jsx`**
- Displays:
  - App logo  
  - Title  
  - Search bar  
- Search input includes a focus animation  
- Controlled by `query` + `setQuery`

---

### **`Form.jsx`**
- Handles new task creation  
- Contains:
  - Task name input  
  - Injected children (category buttons + status dropdown)  
  - Submit button  
- Controlled via `newTask` state

---

### **`CategoryButton.jsx`**
- Represents a single category option  
- Highlights when selected  
- Toggles category inclusion  
- Custom checkbox indicator with FontAwesome icon

---

### **`StatusButton.jsx`**
- Used inside the custom dropdown  
- Sets the task status (Todo / Doing / Done)

---

### **`StatusColumn.jsx`**
- Represents one Kanban column  
- Displays tasks filtered by status  
- Supports:
  - Task deletion  
  - Inline name editing  
  - Category removal  

---

### **`TaskCard.jsx`**
- Represents a single task  
- Features:
  - Inline editing via hidden textarea  
  - Category removal  
  - Delete button  
- Smooth UX:
  - Click title → focus textarea  
  - Caret moves to end  
  - Enter key exits editing mode  

---

## 🛠️ Technologies Used

- **JavaScript**
- **React**
- **Vite**
- **Custom CSS**
- **FontAwesome Icons**
- **Vercel**


---

## 📸 Screenshots

### 🖼️ Task Board Layout  
<img width="100%" alt="task manager" src="https://github.com/user-attachments/assets/5a818060-3010-4917-9bc9-c3b48c37c83f" />

### 🖼️ Task Creation Sidebar  
<img width="400" height="907" alt="task manager" src="https://github.com/user-attachments/assets/395a0b06-544f-461b-b5fc-0b74e8b6b906" />


### 🖼️ Inline Editing  
<img width="100%" alt="task manager" src="https://github.com/user-attachments/assets/39881c24-3186-4602-82ad-90f69fa4e2b3" />

---


## 📜 License

This project was created as part of ongoing frontend development practice.  
It is open‑source and available for anyone to explore, learn from, or extend.
