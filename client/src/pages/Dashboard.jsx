import { useEffect, useState } from 'react';
import API from '../services/api.js';

function StatCard({ title, value }) {
  return (
    <div className="card" style={{ padding: 14 }}>
      <div style={{ color: 'var(--muted)', fontSize: 13, fontWeight: 700 }}>{title}</div>
      <div style={{ fontSize: 24, fontWeight: 900, marginTop: 6 }}>{value ?? '—'}</div>
    </div>
  );
}

export default function Dashboard() {
  const [summary, setSummary] = useState(null);

  useEffect(() => {
    API.get('/dashboard/summary')
      .then((res) => setSummary(res.data))
      .catch(() => {
        // Backend not implemented yet; keep UI functional.
        setSummary({ cropsCount: 0, livestockCount: 0, income: 0, expenses: 0 });
      });
  }, []);

  const profit = (summary?.income ?? 0) - (summary?.expenses ?? 0);

  return (
    <div className="grid" style={{ gap: 16 }}>
      <div className="grid" style={{ gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))' }}>
        <StatCard title="Total Crops" value={summary?.cropsCount} />
        <StatCard title="Livestock Count" value={summary?.livestockCount} />
        <StatCard title="Income" value={summary?.income} />
        <StatCard title="Expenses" value={summary?.expenses} />
      </div>

      <div className="card" style={{ padding: 16 }}>
        <div style={{ display: 'flex', alignItems: 'baseline', justifyContent: 'space-between', gap: 12, flexWrap: 'wrap' }}>
          <div>
            <div style={{ fontWeight: 900, fontSize: 18 }}>Profit Overview</div>
            <div style={{ color: 'var(--muted)', marginTop: 4 }}>Calculated from income - expenses</div>
          </div>
          <div style={{ fontWeight: 1000, fontSize: 26, color: profit >= 0 ? 'var(--green)' : '#b91c1c' }}>
            {profit}
          </div>
        </div>

        <div style={{ marginTop: 14, color: 'var(--muted)', fontSize: 13 }}>
          Recent activity and detailed charts will be added once the backend modules are fully implemented.
        </div>
      </div>
    </div>
  );
}

