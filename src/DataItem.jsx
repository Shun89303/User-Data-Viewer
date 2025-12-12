import React from 'react';

function DataItem({name, active, role}) {
    const statusText = active ? 'ONLINE' : 'OFFLINE';

    const statusColor = active ? 'green' : 'red';

    const cardStyle = {
        padding: '10px',
        border: '1px solid #ccc',
        margin: '5px',
        borderRadius: '5px',
        backgroundColor: active ? '#e6ffe6' : '#ffeeee'
    };

    return(
        <div style={cardStyle}>
            <h3>{name}</h3>
            <p>Role: {role}</p>
            <p style={{color: statusColor, fontWeight: 'bold'}}>
                Status: {statusText}
            </p>
        </div>
    )
}

export default DataItem;