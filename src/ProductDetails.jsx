import React, { useState, useEffect } from 'react';

function ProductDetails({ onCalculate, onReset }) {
  const [productName, setProductName] = useState('');
  const [quantity, setQuantity] = useState(1);
  const [unitPrice, setUnitPrice] = useState(0);

  useEffect(() => {
    document.title = 'Price Checker';
  }, []);

  const calculateTotal = () => {
    const data = {
      productName,
      quantity,
      unitPrice,
      total: quantity * unitPrice,
    };
    onCalculate(data);
  };

  const resetFields = () => {
    setProductName('');
    setQuantity(1);
    setUnitPrice(0);
    onReset();
  };

  return (
    <div>
      <h3>Product Details</h3>
      <label>
        Product Name:
        <input type="text" value={productName} onChange={(e) => setProductName(e.target.value)} />
      </label>
      <br />
      <label>
        Quantity:
        <input type="number" value={quantity} onChange={(e) => setQuantity(parseInt(e.target.value))} />
      </label>
      <br />
      <label>
        Unit Price:
        <input type="number" value={unitPrice} onChange={(e) => setUnitPrice(parseFloat(e.target.value))} />
      </label>
      <br />
      <button onClick={calculateTotal}>Calculate</button>
      <button onClick={resetFields}>Reset</button>
    </div>
  );
}

export default ProductDetails;