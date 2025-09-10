import React, { useState } from 'react';

const CustomerForm = ({ onSubmit, customer, title = "Add Customer" }) => {
  const [formData, setFormData] = useState({
    name: customer.name || '',
    phone: customer.phone || '',
    email: customer.email || ''
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onSubmit(formData);
    if (!customer.id) { // Only reset if adding new
      setFormData({ name: '', phone: '', email: '' });
    }
  };

  return (
    <form onSubmit={handleSubmit} style={styles.form}>
      <h2>{title}</h2>
      <input
        name="name"
        placeholder="Customer Name"
        required
        value={formData.name}
        onChange={handleChange}
      />
      <input
        name="phone"
        placeholder="Phone (optional)"
        value={formData.phone}
        onChange={handleChange}
      />
      <input
        name="email"
        type="email"
        placeholder="Email (optional)"
        value={formData.email}
        onChange={handleChange}
      />
      <button type="submit">Submit</button>
    </form>
  );
};

const styles = {
  form: {
    display: 'grid',
    gap: '10px',
    maxWidth: '500px',
    margin: '20px 0',
    padding: '20px',
    border: '1px solid #ddd',
    borderRadius: '8px',
    background: '#f9f9f9'
  }
};

export default CustomerForm;