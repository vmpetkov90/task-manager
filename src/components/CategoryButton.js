import React from 'react'
import './CategoryButton.css'

/*
  CategoryButton
  --------------------------------------------------
  - Represents a single category option in the task form.
  - Shows a custom checkbox + category name.
  - Highlights itself when selected.
  - Toggles category selection on click.
*/

export const CategoryButton = ({ isSelected, value, addTaskCategories }) => {
  return (
    <button
      className={isSelected(value) ? 'category-button selected' : 'category-button'}
      value={value}
      onClick={(e) => addTaskCategories(e)}
    >
      {/* Custom checkbox indicator */}
      <span className="checkbox">
        <i className="fa-solid fa-check"></i>
      </span>

      {/* Category label */}
      {value}
    </button>
  )
}
