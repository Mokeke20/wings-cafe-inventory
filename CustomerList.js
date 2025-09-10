import React, { useState } from 'react';
import CustomerForm from './CustomerForm';

const CustomerList = ({ customers, onUpdate, onDelete }) => {
  const [editCustomer, setEditCustomer] = useState(null);

  const handleUpdate = (customerData) => {
    onUpdate(editCustomer.id, customerData);
    setEditCustomer(null);
  };

  return (
    <div>
      <h2>👥 Customer List</h2>
      
      {editCustomer && (
        <CustomerForm
          customer={editCustomer}
          onSubmit={handleUpdate}
          title="Edit Customer"
        />
      )}

      {customers.length === 0 ? (
        <p>No customers added yet.</p>
      ) : (
        <table style={tableStyles.table}>
          <thead>
            <tr>
              <th>Name</th>
              <th>Phone</th>
              <th>Email</th>
              <th>Visits</th>
              <th>Total Spent</th>
              <th>Last Visit</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {customers.map(c => (
              <tr key={c.id}>
                <td>{c.name}</td>
                <td>{c.phone || '—'}</td>
                <td>{c.email || '—'}</td>
                <td>{c.visitCount}</td>
                <td>M{c.totalSpent.toFixed(2)}</td>
                <td>{new Date(c.lastVisit).toLocaleDateString()}</td>
                <td>
                  <button
                    onClick={() => setEditCustomer(c)}
                    style={{ marginRight: '5px' }}
                  >
                    Edit
                  </button>
                  <button
                    onClick={() => onDelete(c.id)}
                    style={{ backgroundColor: '#e74c3c', color: 'white' }}
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
};

const tableStyles = {
  table: {
    width: '100%',
    borderCollapse: 'collapse',
    marginTop: '20px'
  }
};

export default CustomerList;