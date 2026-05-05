import React from 'react'
import './Header.css'

/*
  Header Component
  --------------------------------------------------
  - Displays the app logo + title.
  - Contains the search bar.
  - Handles search input and focus animation.
*/

export const Header = ({ query, setQuery }) => {
  
  // Toggles the "focus" class on the search container
  // This triggers the expanding animation in CSS
  function inputFocus(e) {
    e.target.parentElement.classList.toggle('focus')
  }

  return (
    <header>
      {/* Logo + Title */}
      <div className="logo-container">
        <i className="fa-solid fa-list-check"></i>
        <h1>Task Manager</h1>
      </div>

      {/* Search Bar */}
      <div className="search-container">
        <i className="fa-solid fa-magnifying-glass"></i>

        <input
          className="search"
          value={query}
          type="text"
          placeholder="Search"
          onChange={(e) => setQuery(e.target.value)}
          onFocus={(e) => inputFocus(e)}
          onBlur={(e) => inputFocus(e)}
        />
      </div>
    </header>
  )
}
