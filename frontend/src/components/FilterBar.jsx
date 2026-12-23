import { CATEGORIES } from '../constants.js'

// Every category is visible with its record count, so there is no menu to open.
export default function FilterBar({
  transactions,
  search,
  category,
  onSearchChange,
  onCategoryChange,
}) {
  const isFiltering = search !== '' || category !== 'All'

  function countFor(option) {
    if (option === 'All') return transactions.length
    return transactions.filter((item) => item.category === option).length
  }

  function handleClear() {
    onSearchChange('')
    onCategoryChange('All')
  }

  return (
    <section className="filters" aria-label="Find a transaction">
      <div className="field">
        <label htmlFor="search">Search by title</label>
        <input
          id="search"
          type="search"
          value={search}
          onChange={(event) => onSearchChange(event.target.value)}
        />
      </div>

      <fieldset className="category-filter">
        <legend>Category</legend>
        {['All', ...CATEGORIES].map((option) => (
          <label key={option}>
            <input
              type="radio"
              name="filter-category"
              value={option}
              checked={category === option}
              onChange={() => onCategoryChange(option)}
            />
            <span>{option}</span>
            <span className="count">{countFor(option)}</span>
          </label>
        ))}
      </fieldset>

      {isFiltering && (
        <button type="button" className="button" onClick={handleClear}>
          Clear filters
        </button>
      )}
    </section>
  )
}
