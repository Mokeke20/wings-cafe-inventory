import React from 'react';

const NavBar = ({ active, setActive }) => {
  return (
    <nav style={styles.nav}>
      <h3>Wings Cafe Inventory</h3>
      <div style={styles.menu}>
        
        <button 
          onClick={() => setActive('dashboard')}
          style={active === 'dashboard' ? styles.activeButton : {}}
        >
          Dashboard
        </button>
        <button 
          onClick={() => setActive('products')}
          style={active === 'products' ? styles.activeButton : {}}
        >
          View Products
        </button>
        <button 
          onClick={() => setActive('add')}
          style={active === 'add' ? styles.activeButton : {}}
        >
          Add Product
        </button>
        <button 
          onClick={() => setActive('logs')}
          style={active === 'logs' ? styles.activeButton : {}}
        >
          Transaction Log
        </button>
        <button 
  onClick={() => setActive('customers')}
  style={active === 'customers' ? styles.activeButton : {}}
>
  Customers
</button>

<button 
  onClick={() => setActive('addCustomer')}
  style={active === 'addCustomer' ? styles.activeButton : {}}
>
  Add Customer
</button>

<button 
  onClick={() => setActive('customerReporting')}
  style={active === 'customerReporting' ? styles.activeButton : {}}
>
  Customer Reports
</button>
        <button 
          onClick={() => setActive('reporting')}
          style={active === 'reporting' ? styles.activeButton : {}}
        >
          Reporting
        </button>
      </div>
    </nav>
  );
};

const styles = {
  nav: {
    backgroundColor: '#2312d4ff',
    color: 'white',
    padding: '1rem',
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: '20px'
  },
  menu: {
    display: 'flex',
    gap: '10px'
  },
  activeButton: {
    backgroundColor: '#3498db',
    color: 'white'
  }
};

export default NavBar;