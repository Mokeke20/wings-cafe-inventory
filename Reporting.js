import React from 'react';

const Reporting = ({ products, transactions }) => {
  
  const totalProducts = products.length;
  const lowStockItems = products.filter(p => p.quantity < 10).length;
  const totalTransactions = transactions.length;
  const totalSales = transactions.filter(t => t.action === 'Sold').length;
  const totalRestocks = transactions.filter(t => t.action === 'Restocked').length;
  
  const totalInventoryValue = products.reduce((sum, p) => sum + (p.price * p.quantity), 0);
  
  const soldTransactions = transactions.filter(t => t.action === 'Sold');
  const productSales = {};
  soldTransactions.forEach(t => {
    if (!productSales[t.productName]) {
      productSales[t.productName] = 0;
    }
    productSales[t.productName] += t.quantity;
  });
  
  const topSellingProducts = Object.entries(productSales)
    .sort(([,a], [,b]) => b - a)
    .slice(0, 5)
    .map(([name, quantity]) => ({ name, quantity }));

  return (
    <div style={{ padding: '20px' }}>
      <h2>📈 Reporting Dashboard</h2>
      
      <div style={styles.statsGrid}>
        <div style={styles.statCard}>
          <h3>Total Products</h3>
          <p style={{ fontSize: '24px', fontWeight: 'bold' }}>{totalProducts}</p>
        </div>
        
        <div style={styles.statCard}>
          <h3>Low Stock Items</h3>
          <p style={{ fontSize: '24px', fontWeight: 'bold', color: lowStockItems > 0 ? 'red' : 'green' }}>
            {lowStockItems}
          </p>
        </div>
        
        <div style={styles.statCard}>
          <h3>Total Transactions</h3>
          <p style={{ fontSize: '24px', fontWeight: 'bold' }}>{totalTransactions}</p>
        </div>
        
        <div style={styles.statCard}>
          <h3>Total Sales</h3>
          <p style={{ fontSize: '24px', fontWeight: 'bold', color: '#e74c3c' }}>{totalSales}</p>
        </div>
        
        <div style={styles.statCard}>
          <h3>Total Restocks</h3>
          <p style={{ fontSize: '24px', fontWeight: 'bold', color: '#27ae60' }}>{totalRestocks}</p>
        </div>
        
        <div style={styles.statCard}>
          <h3>Inventory Value</h3>
          <p style={{ fontSize: '24px', fontWeight: 'bold' }}>M{totalInventoryValue.toFixed(2)}</p>
        </div>
      </div>
      
      <div style={{ marginTop: '30px' }}>
        <h3>Top 5 Selling Products</h3>
        {topSellingProducts.length === 0 ? (
          <p>No sales data available yet.</p>
        ) : (
          <table style={{ width: '100%', borderCollapse: 'collapse', marginTop: '10px' }}>
            <thead>
              <tr style={{ backgroundColor: '#17e987ff' }}>
                <th style={{ padding: '10px', textAlign: 'left' }}>Product</th>
                <th style={{ padding: '10px', textAlign: 'right' }}>Units Sold</th>
              </tr>
            </thead>
            <tbody>
              {topSellingProducts.map((product, index) => (
                <tr key={index} style={{ borderBottom: '1px solid #eee' }}>
                  <td style={{ padding: '10px', textAlign: 'left' }}>{product.name}</td>
                  <td style={{ padding: '10px', textAlign: 'right' }}>{product.quantity}</td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
      
      <div style={{ marginTop: '30px' }}>
        <h3>Low Stock Alert</h3>
        {products.filter(p => p.quantity < 10).length === 0 ? (
          <p style={{ color: 'green' }}>✅ All products have sufficient stock.</p>
        ) : (
          <div style={{ backgroundColor: 'blue', border: '1px solid #ffeaa7', padding: '15px', borderRadius: '5px' }}>
            <p style={{ color: '#856404', fontWeight: 'bold' }}>⚠️ The following products need restocking:</p>
            <ul>
              {products
                .filter(p => p.quantity < 10)
                .map(p => (
                  <li key={p.id} style={{ margin: '5px 0' }}>
                    <strong>{p.name}</strong>: {p.quantity} units remaining
                  </li>
                ))
              }
            </ul>
          </div>
        )}
      </div>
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
    backgroundColor: '#097ff4ff',
    border: '1px solid #dee2e6',
    borderRadius: '8px',
    padding: '20px',
    textAlign: 'center',
    boxShadow: '0 2px 4px rgba(0,0,0,0.1)'
  }
};

export default Reporting;