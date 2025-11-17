import React from 'react';
import { UserItem } from './explore/UserItem';
import Link from './next/link';

interface ItemListProps {
  items: UserItem[]; // Gunakan tipe data UserItem
  onDelete: (id: string) => void;
}

const ItemList: React.FC<ItemListProps> = ({ items, onDelete }) => {
  return (
    <div className="list-group">
      {items.length === 0 ? (
        <p className="text-muted">There is no information in this item.</p>
      ) : (
        items.map((item) => (
          <div
            key={item.id}
            className="list-group-item d-flex justify-content-between align-items-center"
          >
            {/* Link ke halaman detail/edit */}
            <Link href={`/list/${item.id}`} className="flex-grow-1 text-decoration-none text-dark">
                {item.name}
                <small className="ms-3 text-muted"> (Details: {new Date(item.createdAt).toLocaleDateString()})</small>
            </Link>
            
            <button
              className="btn btn-danger btn-sm"
              onClick={() => onDelete(item.id)}
            >
              Delete
            </button>
          </div>
        ))
      )}
    </div>
  );
};

export default ItemList;