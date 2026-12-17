import { Search, Tag, ChevronDown } from 'lucide-react'

export default function SearchBar({ search, onSearchChange, selectedTag, onTagChange, tags }) {
  return <div className="search-tools">
    <label className="search-field"><Search size={20} /><input value={search} onChange={e => onSearchChange(e.target.value)} placeholder="Поиск задач, меток, описания..." /><kbd>⌘ K</kbd></label>
    <label className="tag-select"><Tag size={18} /><select value={selectedTag} onChange={e => onTagChange(e.target.value)}>
      <option value="Все метки">Все метки</option>
      {tags.map(tag => <option key={tag} value={tag}>{tag}</option>)}
    </select><ChevronDown size={16} /></label>
  </div>
}
