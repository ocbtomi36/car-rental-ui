import "./SearchBar.css"

function SearchBar({filter, onFilterChange, placeholder}) {
  return (
    <div className="list-controlls__filterbar">
        <input className="list-controlls__filterBar__input" type="text" placeholder={placeholder} value={filter} onChange={(e) => onFilterChange(e.target.value)} />
    </div>
  )
}

export default SearchBar