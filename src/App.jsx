import initialData from './data';
import React, {useState} from 'react'
import DataList from './DataList';
import FilterBar from './FilterBar';
import './App.css'

function App() {
  const [items, setItems] = useState(initialData);
  const [filter, setFilter] = useState('all');

  // Function to change the filter state (will be passed as a prop)
  const handleFilterChange = (newFilter) => {
    setFilter(newFilter);
  };

  // Conditionals: Calculate the filtered list based on the 'filter' state
  const filteredItems = items.filter(item => {
    if (filter === 'active') {
      return item.active === true;
    }
    if (filter === 'inactive') {
      return item.active === false;
    }
    // 'all' filter returns true for all items
    return true; 
  });
  
  return (
    <div>
      <h1>User Data Viewer</h1>
      {/* 1. Pass the filter function down as a prop */}
      <FilterBar onFilterChange={handleFilterChange} currentFilter={filter} /> 

      {/* 2. Pass the filtered list (filteredItems) to the DataList */}
      <DataList items={filteredItems} /> 
    </div>
  );
}

export default App;