import React from 'react';

const CustomerReporting = ({ customers, transactions, products }) => {
  const totalCustomers = customers.length;
  const loyalCustomers = customers.filter(c => c.visitCount >= 5).length;

  const totalRevenueFromCustomers = transactions
    .filter(t => t.action === 'Sold' && t.customerId)
    .reduce((sum, t) => {
      
      const product = products.find(p => p.id === t.productId);
      const pricePerUnit = product ? product.price : 0; 
      return sum + (t.quantity * pricePerUnit);
    }, 0);

  const topCustomers = [...customers]
    .sort((a, b) => b.visitCount - a.visitCount)
    .slice(0, 5);

  return (
    <div style={{ padding: '20px' }}>
      <h2>👑 Customer Analytics</h2>

      <div style={styles.statsGrid}>
        <div style={styles.statCard}>
          <h3>Total Customers</h3>
          <p style={{ fontSize: '24px', fontWeight: 'bold' }}>{totalCustomers}</p>
        </div>
        <div style={styles.statCard}>
          <h3>Loyal Customers (5+ visits)</h3>
          <p style={{ fontSize: '24px', fontWeight: 'bold', color: '#27ae60' }}>{loyalCustomers}</p>
        </div>
        <div style={styles.statCard}>
          <h3>Total Revenue from Customers</h3>
          <p style={{ fontSize: '24px', fontWeight: 'bold' }}>${totalRevenueFromCustomers.toFixed(2)}</p>
        </div>
      </div>

      <div style={{ marginTop: '30px' }}>
        <h3>Top 5 Customers by Visit Count</h3>
        {topCustomers.length === 0 ? (
          <p>No customer data yet.</p>
        ) : (
          <table style={tableStyles.table}>
            <thead>
              <tr>
                <th>Customer</th>
                <th>Phone</th>
                <th>Visits</th>
                <th>Total Spent</th>
                <th>Last Visit</th>
              </tr>
            </thead>
            <tbody>
              {topCustomers.map(c => (
                <tr key={c.id}>
                  <td>{c.name}</td>
                  <td>{c.phone || '—'}</td>
                  <td>{c.visitCount}</td>
                  <td>M{c.totalSpent.toFixed(2)}</td>
                  <td>{new Date(c.lastVisit).toLocaleDateString()}</td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>

      {/* Optional: Show warning if products not passed */}
      {!products && (
        <div style={{
          backgroundColor: '#fff3cd',
          color: '#856404',
          padding: '10px',
          borderRadius: '4px',
          marginTop: '20px'
        }}>
          ⚠️ Note: Product data not available — revenue calculation may be inaccurate.
        </div>
      )}
    </div>
  );
};

const styles = {
  statsGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
    gap: '20px',
    marginTop: '20px'
  },
  statCard: {
    backgroundColor: '#f8f9fa',
    border: '1px solid #dee2e6',
    borderRadius: '8px',
    padding: '20px',
    textAlign: 'center',
    boxShadow: '0 2px 4px rgba(0,0,0,0.1)'
  }
};

const tableStyles = {
  table: {
    width: '100%',
    borderCollapse: 'collapse',
    marginTop: '20px'
  }
};

export default CustomerReporting;