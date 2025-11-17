'use client';

import React, { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';

interface UserItem { id: string; name: string; } 

export default function ItemDetailPage({ params }: { params: { id: string } }) {
  const { id } = params;
  const router = useRouter();
  const [item, setItem] = useState<UserItem | null>(null);
  const [isEditing, setIsEditing] = useState(false);
  const [newName, setNewName] = useState('');
  const [loading, setLoading] = useState(true);

  // Mendapatkan detail item
  const fetchItem = async () => {
    try {
        const res = await fetch('/api/items');
        if (res.ok) {
            const items: UserItem[] = await res.json();
            const foundItem = items.find((i) => i.id === id);
            if (foundItem) {
                setItem(foundItem);
                setNewName(foundItem.name);
            }
        }
    } catch (error) {
        console.error("Error fetching item:", error);
    } finally {
        setLoading(false);
    }
  };

  useEffect(() => {
    fetchItem();
  }, [id]);

  // 4. c. Implementasi Fitur Edit (API PUT)
  const handleEdit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const res = await fetch(`/api/items/${id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name: newName }),
      });

      if (res.ok) {
        alert("Item changed!");
        fetchItem(); // Refresh data
        setIsEditing(false);
      } else {
        alert("Failed to change the item!");
      }
    } catch (error) {
      console.error("Error editing item:", error);
    }
  };
  //Sisa komponen detail/edit di sini
  
  if (loading) return <div className="container mt-5"><p>Loading...</p></div>;
  if (!item) return <div className="container mt-5"><div className="alert alert-warning">Item was not found. Please check if the Item name is correct.</div></div>;

  return (
    <div className="container mt-5">
      <div className="card shadow-lg">
        <div className="card-header bg-success text-white">
          <h2 className="h4 mb-0">Detail & Edit Item</h2>
        </div>
        <div className="card-body">
          {isEditing ? (
            <form onSubmit={handleEdit}>
              {/* Form input edit */}
              <div className="mb-3">
                <label className="form-label">Name of the new item:</label>
                <input
                  type="text"
                  className="form-control"
                  value={newName}
                  onChange={(e) => setNewName(e.target.value)}
                  required
                />
              </div>
              <button type="submit" className="btn btn-success me-2">
                Save Changes
              </button>
              <button type="button" className="btn btn-secondary" onClick={() => setIsEditing(false)}>
                Cancel
              </button>
            </form>
          ) : (
            <details>
              {/* Tampilan detail */}
              <p className="card-text">
                <strong>ID Item:</strong> {item.id}
              </p>
              <p className="card-text h5">
                **Item Name:** {item.name}
              </p>
              <button className="btn btn-warning mt-3" onClick={() => setIsEditing(true)}>
                Edit Item
              </button>
            </details>
          )}
        </div>
        <div className="card-footer">
          <button 
            className="btn btn-outline-secondary" 
            onClick={() => router.push('/list')} 
          >
            &larr; Go Back to the Home Page
          </button>
        </div>
      </div>
    </div>
  );
}


