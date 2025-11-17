'use client';

import React, { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';

interface ListItem {
  id: string;
  name: string;
}

const STORAGE_KEY = '';

export default function ItemDetailPage({ params }: { params: { id: string } }) {
  const { id } = params;
  const [item, setItem] = useState<ListItem | null>(null);
  const router = useRouter();

  useEffect(() => {
    if (typeof window !== 'undefined') {
      const storedItems = localStorage.getItem(STORAGE_KEY);
      if (storedItems) {
        const items: ListItem[] = JSON.parse(storedItems);
        const foundItem = items.find((i) => i.id === id);
        setItem(foundItem || null);
      }
    }
  }, [id]);

  if (!item) {
    return (
        <div className="container mt-5">
            <div className="alert alert-warning">This item could not be found. Please check if the product name is correct</div>
            <Link href="/list" className="btn btn-secondary mt-3">
              Go back to the Home page  
            </Link>
        </div>
    );
  }

  return (
    <div className="container mt-5">
      <div className="card shadow-lg">
        <div className="card-header bg-success text-white">
          <h2 className="h4 mb-0">Details</h2>
        </div>
        <div className="card-body">
          <p className="card-text">
            <strong>ID Item:</strong> {item.id}
          </p>
          <p className="card-text">
            <strong>Item Name:</strong> {item.name}
          </p>
        </div>
        <div className="card-footer">
          <button 
            className="btn btn-outline-secondary" 
            onClick={() => router.back()}
          >
            Go back to the Home Page
          </button>
        </div>
      </div>
    </div>
  );
}
