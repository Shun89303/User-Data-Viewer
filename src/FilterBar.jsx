// FilterBar.jsx
import React from 'react';

// Destructure the prop function (onFilterChange) and the current filter
function FilterBar({ onFilterChange, currentFilter }) {
  
  const buttonStyle = (filterName) => ({
    padding: '10px 15px',
    marginRight: '10px',
    cursor: 'pointer',
    // Conditional: Highlight the button if it's the current filter
    backgroundColor: currentFilter === filterName ? '#007bff' : '#ccc',
    color: currentFilter === filterName ? 'white' : 'black',
    border: 'none',
    borderRadius: '4px',
  });

  return (
    <div style={{ margin: '20px 0' }}>
      <button 
        style={buttonStyle('all')}
        // Call the prop function with the new filter value
        onClick={() => onFilterChange('all')}
      >
        Show All
      </button>
      <button 
        style={buttonStyle('active')}
        onClick={() => onFilterChange('active')}
      >
        Show Active
      </button>
      <button 
        style={buttonStyle('inactive')}
        onClick={() => onFilterChange('inactive')}
      >
        Show Inactive
      </button>
    </div>
  );
}

export default FilterBar;