// src/components/TransactionLog.js
import React from 'react';

const TransactionLog = ({ transactions }) => {
  // Sort by latest first
  const sortedLogs = [...transactions].sort(
    (a, b) => new Date(b.timestamp) - new Date(a.timestamp)
  );

  return (
    <div style={{ padding: '20px' }}>
      <h2>📦 Transaction & Sales Log</h2>
      {sortedLogs.length === 0 ? (
        <p>No transactions recorded yet.</p>
      ) : (
        <table border="1" cellPadding="10" cellSpacing="0" style={{ width: '100%', borderCollapse: 'collapse' }}>
          <thead>
            <tr style={{ backgroundColor: '#2c3e50', color: 'white' }}>
              <th>Product</th>
              <th>Action</th>
              <th>Quantity</th>
              <th>Remaining Stock</th>
              <th>Date & Time</th>
            </tr>
          </thead>
          <tbody>
            {sortedLogs.map((log, index) => (
              <tr key={index} style={{ textAlign: 'center' }}>
                <td>{log.productName}</td>
                <td>
                  <span style={{
                    color: log.action === 'Sold' ? 'red' : 'green',
                    fontWeight: 'bold'
                  }}>
                    {log.action}
                  </span>
                </td>
                <td>{log.quantity}</td>
                <td>{log.remainingStock}</td>
                <td>{new Date(log.timestamp).toLocaleString()}</td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
};

export default TransactionLog;