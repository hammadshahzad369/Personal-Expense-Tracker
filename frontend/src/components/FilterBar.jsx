import { CATEGORIES } from '../constants.js'

export default function FilterBar({ search, category, onSearchChange, onCategoryChange }) {
  return (
    <div className="filters">
      <div className="field">
        <label htmlFor="search">Search by title</label>
        <input
          id="search"
          type="search"
          value={search}
          onChange={(event) => onSearchChange(event.target.value)}
        />
      </div>
      <div className="field">
        <label htmlFor="filter-category">Filter by category</label>
        <select
          id="filter-category"
          value={category}
          onChange={(event) => onCategoryChange(event.target.value)}
        >
          <option>All</option>
          {CATEGORIES.map((option) => (
            <option key={option}>{option}</option>
          ))}
        </select>
      </div>
    </div>
  )
}
