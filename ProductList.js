
import React, { useState } from 'react';
import ProductForm from './ProductForm';

const ProductList = ({ products, onDelete, onUpdate, onSell, onRestock }) => {
  const [editProduct, setEditProduct] = useState(null);
  const [showSellModal, setShowSellModal] = useState(null);
  const [showRestockModal, setShowRestockModal] = useState(null);

  const handleUpdate = (product) => {
    onUpdate(editProduct.id, product);
    setEditProduct(null);
  };

  const handleSell = (e, productId) => {
    e.preventDefault();
    const quantity = parseInt(e.target.quantity.value);
    if (quantity > 0) {
      onSell(productId, quantity);
      setShowSellModal(null);
    }
  };

  const handleRestock = (e, productId) => {
    e.preventDefault();
    const quantity = parseInt(e.target.quantity.value);
    if (quantity > 0) {
      onRestock(productId, quantity);
      setShowRestockModal(null);
    }
  };

  return (
    <div>
      <h2>Product List</h2>
      
      {editProduct && (
        <ProductForm
          product={editProduct}
          onSubmit={handleUpdate}
          title="Edit Product"
        />
      )}
      
      {showSellModal && (
        <div style={modalStyles.modal}>
          <div style={modalStyles.content}>
            <h3>Sell {showSellModal.name}</h3>
            <form onSubmit={(e) => handleSell(e, showSellModal.id)}>
              <input 
                name="quantity" 
                type="number" 
                min="1" 
                max={showSellModal.quantity}
                placeholder="Quantity to sell"
                required
                style={{ marginBottom: '10px', padding: '8px' }}
              />
              <div>
                <button type="submit" style={{ backgroundColor: '#e74c3c' }}>Sell</button>
                <button type="button" onClick={() => setShowSellModal(null)} style={{ marginLeft: '10px' }}>
                  Cancel
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
      
      {showRestockModal && (
        <div style={modalStyles.modal}>
          <div style={modalStyles.content}>
            <h3>Restock {showRestockModal.name}</h3>
            <form onSubmit={(e) => handleRestock(e, showRestockModal.id)}>
              <input 
                name="quantity" 
                type="number" 
                min="1" 
                placeholder="Quantity to add"
                required
                style={{ marginBottom: '10px', padding: '8px' }}
              />
              <div>
                <button type="submit" style={{ backgroundColor: '#27ae60' }}>Restock</button>
                <button type="button" onClick={() => setShowRestockModal(null)} style={{ marginLeft: '10px' }}>
                  Cancel
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      <table border="1" cellPadding="8" cellSpacing="0" style={{ width: '100%', borderCollapse: 'collapse' }}>
        <thead>
          <tr style={{ backgroundColor: '#f4f4f4' }}>
            <th>Name</th>
            <th>Description</th>
            <th>Category</th>
            <th>Price</th>
            <th>Quantity</th>
            <th>Status</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {products.map(p => (
            <tr key={p.id}>
              <td>{p.name}</td>
              <td>{p.description}</td>
              <td>{p.category}</td>
              <td>M{p.price.toFixed(2)}</td>
              <td>{p.quantity}</td>
              <td style={{
                color: p.quantity < 10 ? 'red' : 'green',
                fontWeight: 'bold'
              }}>
                {p.quantity < 10 ? '⚠️ Low Stock' : '✅ In Stock'}
              </td>
              <td>
                <button 
                  onClick={() => setEditProduct(p)}
                  style={{ marginRight: '5px', padding: '5px 10px' }}
                >
                  Edit
                </button>
                <button 
                  onClick={() => setShowSellModal(p)}
                  disabled={p.quantity <= 0}
                  style={{ 
                    marginRight: '5px', 
                    padding: '5px 10px',
                    backgroundColor: p.quantity <= 0 ? '#ccc' : '#e74c3c',
                    color: 'white'
                  }}
                >
                  Sell
                </button>
                <button 
                  onClick={() => setShowRestockModal(p)}
                  style={{ 
                    marginRight: '5px', 
                    padding: '5px 10px',
                    backgroundColor: '#27ae60',
                    color: 'white'
                  }}
                >
                  Restock
                </button>
                <button 
                  onClick={() => onDelete(p.id)} 
                  style={{ 
                    padding: '5px 10px',
                    backgroundColor: '#c0392b',
                    color: 'white'
                  }}
                >
                  Delete
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

const modalStyles = {
  modal: {
    position: 'fixed',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: 'rgba(0,0,0,0.5)',
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    zIndex: 1000
  },
  content: {
    backgroundColor: 'white',
    padding: '20px',
    borderRadius: '8px',
    minWidth: '300px'
  }
};

export default ProductList;