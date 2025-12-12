import React from 'react';
import DataItem from './DataItem';

function DataList({items}) {
    if (items.length === 0) {
        return <p>No users match the current filter!</p>;
    }

    return (
        <div style={{display: 'flex', flexWrap: 'wrap'}}>
            {items.map(item => (
                <DataItem 
                    key={item.id}
                    name={item.name}
                    active={item.active}
                    role={item.role}
                />
            ))}
        </div>
    );
}

export default DataList;