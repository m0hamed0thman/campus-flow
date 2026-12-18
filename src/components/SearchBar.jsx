import { Search, X } from 'lucide-react'

export default function SearchBar({ value, onChange, placeholder = 'Search' }) {
  return (
    <label className="searchbar">
      <Search size={16} />
      <input type="text" value={value} placeholder={placeholder} onChange={(event) => onChange(event.target.value)} />
      {value && (
        <button type="button" className="searchbar-clear" aria-label="Clear search" onClick={() => onChange('')}>
          <X size={14} />
        </button>
      )}
    </label>
  )
}
