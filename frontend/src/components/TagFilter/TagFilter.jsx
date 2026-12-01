import { useEffect, useState } from 'react';
import './TagFilter.css';
import { api } from '../../api.js';

export default function TagFilter({ selected, onChange }) {
  const [search, setSearch] = useState('');
  const [tags, setTags] = useState([]);

  useEffect(() => {
    api('/tags?search=' + encodeURIComponent(search))
      .then((data) => setTags(data.tags))
      .catch(() => setTags([]));
  }, [search]);

  function toggle(name) {
    if (selected.includes(name)) {
      onChange(selected.filter((t) => t !== name));
    } else {
      onChange([...selected, name]);
    }
  }

  return (
    <div className='tagfilter-container'>
      <h3>FILTER BY TAGS</h3>
      <input placeholder='Search...' value={search} onChange={(e) => setSearch(e.target.value)} />

      <div className='tagfilter-list'>
        {tags.map((name) => (
          <button
            key={name}
            className={selected.includes(name) ? 'on' : ''}
            onClick={() => toggle(name)}
          >
            {name}
          </button>
        ))}
        {tags.length === 0 && <p>No tags found</p>}
      </div>

      {selected.length > 0 && (
        <button className='tagfilter-clear' onClick={() => onChange([])}>
          Delete filters ({selected.length})
        </button>
      )}
    </div>
  );
}
