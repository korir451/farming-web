import { useEffect, useState } from 'react';
import API from '../services/api.js';

export default function Crops() {
  const [crops, setCrops] = useState([]);

  useEffect(() => {
    API.get('/crops')
      .then((res) => setCrops(res.data))
      .catch(() => setCrops([]));
  }, []);

  return (
    <div className="grid" style={{ gap: 16 }}>
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 12, flexWrap: 'wrap' }}>
        <div>
          <div style={{ fontSize: 20, fontWeight: 900 }}>Crop Records</div>
          <div style={{ color: 'var(--muted)', fontSize: 13, marginTop: 4 }}>Add and track planting & harvest information.</div>
        </div>
      </div>

      <div className="card" style={{ padding: 12 }}>
        <table className="table">
          <thead>
            <tr>
              <th>Name</th>
              <th>Planting</th>
              <th>Harvest</th>
              <th>Status</th>
            </tr>
          </thead>
          <tbody>
            {crops.length === 0 ? (
              <tr>
                <td colSpan={4} style={{ color: 'var(--muted)', padding: 14 }}>
                  No crops found.
                </td>
              </tr>
            ) : (
              crops.map((c) => (
                <tr key={c.id}>
                  <td style={{ fontWeight: 700 }}>{c.crop_name}</td>
                  <td>{c.planting_date || '—'}</td>
                  <td>{c.harvest_date || '—'}</td>
                  <td>
                    <span className="badge">{c.status || '—'}</span>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      <div className="card" style={{ padding: 16 }}>
        <div style={{ fontWeight: 900 }}>Next</div>
        <div style={{ color: 'var(--muted)', fontSize: 13, marginTop: 6 }}>
          Crop create/update forms will be wired once the backend crop endpoints are completed.
        </div>
      </div>
    </div>
  );
}

