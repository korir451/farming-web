import { useEffect, useState } from 'react';
import API from '../services/api.js';

export default function Expenses() {
  const [items, setItems] = useState([]);

  useEffect(() => {
    API.get('/expenses')
      .then((res) => setItems(res.data))
      .catch(() => setItems([]));
  }, []);

  return (
    <div className="grid" style={{ gap: 16 }}>
      <div>
        <div style={{ fontSize: 20, fontWeight: 900 }}>Expense Tracking</div>
        <div style={{ color: 'var(--muted)', fontSize: 13, marginTop: 4 }}>Seeds, fertilizers, transport, worker salaries.</div>
      </div>

      <div className="card" style={{ padding: 12 }}>
        <table className="table">
          <thead>
            <tr>
              <th>Category</th>
              <th>Amount</th>
              <th>Date</th>
            </tr>
          </thead>
          <tbody>
            {items.length === 0 ? (
              <tr>
                <td colSpan={3} style={{ color: 'var(--muted)', padding: 14 }}>No expenses found.</td>
              </tr>
            ) : (
              items.map((x) => (
                <tr key={x.id}>
                  <td style={{ fontWeight: 700 }}>{x.category}</td>
                  <td>{x.amount}</td>
                  <td>{x.expense_date || '—'}</td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}

