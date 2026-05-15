import { useEffect, useState } from 'react';
import API from '../services/api.js';

export default function Livestock() {
  const [animals, setAnimals] = useState([]);

  useEffect(() => {
    API.get('/livestock')
      .then((res) => setAnimals(res.data))
      .catch(() => setAnimals([]));
  }, []);

  return (
    <div className="grid" style={{ gap: 16 }}>
      <div>
        <div style={{ fontSize: 20, fontWeight: 900 }}>Livestock Management</div>
        <div style={{ color: 'var(--muted)', fontSize: 13, marginTop: 4 }}>Add animals and track vaccination/health.</div>
      </div>

      <div className="card" style={{ padding: 12 }}>
        <table className="table">
          <thead>
            <tr>
              <th>Type</th>
              <th>Quantity</th>
              <th>Vaccination</th>
            </tr>
          </thead>
          <tbody>
            {animals.length === 0 ? (
              <tr>
                <td colSpan={3} style={{ color: 'var(--muted)', padding: 14 }}>No livestock found.</td>
              </tr>
            ) : (
              animals.map((a) => (
                <tr key={a.id}>
                  <td style={{ fontWeight: 700 }}>{a.animal_type}</td>
                  <td>{a.quantity}</td>
                  <td>{a.vaccination_status || '—'}</td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}

