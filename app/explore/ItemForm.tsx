'use client';
import React, { useState } from 'react';
import ItemList from './ItemList';

interface ItemFormProps {
  onAddItem: (itemName: string) => void;
}

const ItemForm: React.FC<ItemFormProps> = ({ onAddItem }) => {
  const [inputValue, setInputValue] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onAddItem(inputValue);
    setInputValue('');
  };

  return (
    <div className="card p-3 shadow-sm mb-4">
        <form onSubmit={handleSubmit} className="d-flex">
            <input
            type="text"
            className="form-control me-2"
            placeholder="Enter the name of yuo new product."
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
            />
            <button type="submit" className="btn btn-primary">
            Add an Item
            </button>
        </form>
    </div>
  );
};

export default ItemList;