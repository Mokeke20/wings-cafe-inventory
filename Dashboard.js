import React, { useState } from 'react';
import ProductForm from './ProductForm';
import ProductList from './ProductList';
import TransactionLog from './TransactionLog';
import Reporting from './Reporting';
import Navbar from './NavBar';
import CustomerForm from './CustomerForm';
import CustomerList from './CustomerList';
import CustomerReporting from './CustomerReporting';
const Dashboard = ({
  products,
  customers,                  
  onAdd,
  onUpdate,
  onDelete,
  onSell,
  onRestock,
  transactions,
  onAddCustomer,              
  onUpdateCustomer,          
  onDeleteCustomer            
}) => {
  const [view, setView] = useState('dashboard');

  return (
    <div>
      {/* === CUSTOMERS LIST === */}
{view === 'customers' && (
  <CustomerList
    customers={customers || []}
    onUpdate={onUpdateCustomer}
    onDelete={onDeleteCustomer}
  />
)}

{/* === ADD CUSTOMER === */}
{view === 'addCustomer' && (
  <CustomerForm
    onSubmit={onAddCustomer}
    customer={{}}
    title="Add New Customer"
  />
)}

{/* === CUSTOMER REPORTING === */}
{view === 'customerReporting' && (
  <CustomerReporting
    customers={customers || []}
    transactions={transactions || []}
    products={products || []}
  />
)}
      {/* Navigation Bar */}
      <Navbar active={view} setActive={setView} />

      {/* Main Content */}
      <div style={{ padding: '20px' }}>
        {/* === DASHBOARD VIEW === */}
        {view === 'dashboard' && (
          <div>
            <h2>📊 Wings Cafe Inventory Dashboard</h2>
            <p>Welcome to the inventory management system.</p>
            <div style={styles.stats}>
              <div style={styles.card}>
                <h3>Total Products</h3>
                <p>{products.length}</p>
              </div>
              <div style={styles.card}>
                <h3>Low Stock Items</h3>
                <p style={{ color: products.filter(p => p.quantity < 10).length > 0 ? 'red' : 'green' }}>
                  {products.filter(p => p.quantity < 10).length}
                </p>
              </div>
              <div style={styles.card}>
                <h3>Total Transactions</h3>
                <p>{transactions.length}</p>
              </div>
            </div>
            
            {/* Low Stock Alert Section */}
            {products.filter(p => p.quantity < 10).length > 0 && (
              <div style={{
                backgroundColor: '#fff3cd',
                border: '1px solid #ffeaa7',
                padding: '15px',
                borderRadius: '5px',
                marginTop: '20px'
              }}>
                <h3 style={{ color: '#856404', margin: '0 0 10px 0' }}>⚠️ Low Stock Alert</h3>
                <p style={{ color: '#856404' }}>
                  {products.filter(p => p.quantity < 10).length} products are running low on stock.
                </p>
              </div>
            )}
          </div>
        )}

        {/* === VIEW PRODUCTS === */}
        {view === 'products' && (
          <ProductList
            products={products}
            onDelete={onDelete}
            onUpdate={onUpdate}
            onSell={onSell}
            onRestock={onRestock}
          />
        )}

        {/* === ADD PRODUCT === */}
        {view === 'add' && (
          <ProductForm onSubmit={onAdd} product={{}} title="Add New Product" />
        )}

        {/* === TRANSACTION / SALES LOG === */}
        {view === 'logs' && <TransactionLog transactions={transactions} />}
        
        {/* === REPORTING === */}
        {view === 'reporting' && (
          <Reporting products={products} transactions={transactions} />
        )}
      </div>
    </div>
  );
};

const styles = {
  stats: {
    display: 'flex',
    gap: '20px',
    margin: '20px 0',
    flexWrap: 'wrap'
  },
  card: {
    border: '1px solid black',
    borderRadius: '8px',
    padding: '15px',
    width: '200px',
    textAlign: 'center',
    backgroundColor: 'grey',
    boxShadow: '0 2px 5px rgba(0,0,0,0.1)'
  }
};

export default Dashboard;