import React, { useState, useEffect } from 'react';
import Dashboard from './components/Dashboard';
import './App.css';

function App() {
  const [products, setProducts] = useState([]);
  const [transactions, setTransactions] = useState([]);
  const [customers, setCustomers] = useState([
  {
    id: 1,
    name: "John Doe",
    phone: "555-1234",
    email: "john@example.com",
    visitCount: 3,
    totalSpent: 89.97,
    lastVisit: new Date(Date.now() - 86400000 * 2) 
  }
]);

  useEffect(() => {
    const savedProducts = localStorage.getItem('wings-cafe-products');
    const savedTransactions = localStorage.getItem('wings-cafe-transactions');
    const savedCustomers = localStorage.getItem('wings-cafe-customers');

    if (savedProducts) {
      setProducts(JSON.parse(savedProducts));
    } else {
      const sampleProducts = [
        {
          id: 1,
          name: "Classic Buffalo Wings",
          description: "Crispy wings tossed in spicy buffalo sauce",
          category: "Food",
          price: 12.99,
          quantity: 50
        },
        {
          id: 2,
          name: "BBQ Wings Platter",
          description: "Smoky BBQ glazed wings with ranch dip",
          category: "Food",
          price: 14.99,
          quantity: 35
        },
        {
          id: 3,
          name: "Spicy Garlic Wings",
          description: "Fiery garlic butter wings",
          category: "Food",
          price: 13.99,
          quantity: 8
        },
        {
          id: 4,
          name: "House Lemonade",
          description: "Freshly squeezed with mint",
          category: "Beverage",
          price: 3.99,
          quantity: 100
        },
        {
          id: 5,
          name: "Craft Root Beer",
          description: "Artisanal small-batch root beer",
          category: "Beverage",
          price: 4.50,
          quantity: 5
        }
      ];
      setProducts(sampleProducts);
    }

    if (savedTransactions) {
      setTransactions(JSON.parse(savedTransactions));
    }

    if (savedCustomers) {
      setCustomers(JSON.parse(savedCustomers));
    }
  }, []);


  useEffect(() => {
    localStorage.setItem('wings-cafe-products', JSON.stringify(products));
  }, [products]);

  useEffect(() => {
    localStorage.setItem('wings-cafe-transactions', JSON.stringify(transactions));
  }, [transactions]);

  useEffect(() => {
    localStorage.setItem('wings-cafe-customers', JSON.stringify(customers));
  }, [customers]);

  // --- Add Product ---
  const addProduct = (product) => {
    const newProduct = { ...product, id: Date.now() };
    setProducts(prev => [...prev, newProduct]);
  };

  // --- Update Product ---
  const updateProduct = (id, updatedProduct) => {
    setProducts(prev => prev.map(p => (p.id === id ? { ...updatedProduct, id } : p)));
  };

  // --- Delete Product ---
  const deleteProduct = (id) => {
    setProducts(prev => prev.filter(p => p.id !== id));
  };

  // --- Add Customer ---
  const addCustomer = (customerData) => {
    const newCustomer = {
      ...customerData,
      id: Date.now(),
      totalSpent: 0,
      visitCount: 0,
      firstVisit: new Date().toISOString(),
      lastVisit: new Date().toISOString()
    };
    setCustomers(prev => [...prev, newCustomer]);
  };

  const updateCustomer = (id, updatedData) => {
    setCustomers(prev =>
      prev.map(c =>
        c.id === id
          ? {
              ...c,
              ...updatedData,
              lastVisit: new Date().toISOString()
            }
          : c
      )
    );
  };

  const deleteCustomer = (id) => {
    setCustomers(prev => prev.filter(c => c.id !== id));
  };

  const sellProduct = (id, quantitySold, customerId = null) => {
    setProducts((prev) =>
      prev.map((p) => {
        if (p.id === id) {
          const newQuantity = Math.max(p.quantity - quantitySold, 0);

          const customer = customerId ? customers.find(c => c.id === customerId) : null;

          setTransactions((prevLogs) => [
            ...prevLogs,
            {
              productId: p.id,
              productName: p.name,
              action: 'Sold',
              quantity: quantitySold,
              remainingStock: newQuantity,
              timestamp: new Date().toISOString(),
              customerId: customerId || null,
              customerName: customer ? customer.name : 'Walk-in Customer',
            },
          ]);

          if (customerId && customer) {
            const amountSpent = p.price * quantitySold;
            updateCustomer(customerId, {
              totalSpent: customer.totalSpent + amountSpent,
              visitCount: customer.visitCount + 1
            });
          }

          return { ...p, quantity: newQuantity };
        }
        return p;
      })
    );
  };

  const restockProduct = (id, quantityAdded) => {
    setProducts((prev) =>
      prev.map((p) => {
        if (p.id === id) {
          const newQuantity = p.quantity + quantityAdded;

          setTransactions((prevLogs) => [
            ...prevLogs,
            {
              productId: p.id,
              productName: p.name,
              action: 'Restocked',
              quantity: quantityAdded,
              remainingStock: newQuantity,
              timestamp: new Date().toISOString(),
            },
          ]);

          return { ...p, quantity: newQuantity };
        }
        return p;
      })
    );
  };

  useEffect(() => {
    const lowStockItems = products.filter(p => p.quantity < 10);
    if (lowStockItems.length > 0) {
      console.log(`⚠️ Alert: ${lowStockItems.length} items are low on stock!`);
    }
  }, [products]);

  
  return (
    <div className="App">
      <Dashboard
  products={products}
  customers={customers}
  onAdd={addProduct}             
  onUpdate={updateProduct}
  onDelete={deleteProduct}
  onSell={sellProduct}
  onRestock={restockProduct}
  transactions={transactions}
  onAddCustomer={addCustomer}
  onUpdateCustomer={updateCustomer}
  onDeleteCustomer={deleteCustomer}
/>
    </div>
  );
}

export default App;