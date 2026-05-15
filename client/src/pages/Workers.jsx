export default function Workers() {
  return (
    <div className="grid" style={{ gap: 16 }}>
      <div>
        <div style={{ fontSize: 20, fontWeight: 900 }}>Workers</div>
        <div style={{ color: 'var(--muted)', fontSize: 13, marginTop: 4 }}>Manage workers, attendance and payments.</div>
      </div>

      <div className="card" style={{ padding: 16 }}>
        <div style={{ fontWeight: 900 }}>Next</div>
        <div style={{ color: 'var(--muted)', fontSize: 13, marginTop: 6 }}>
          Worker create/attendance/payment modules will be wired after backend endpoints are implemented.
        </div>
      </div>
    </div>
  );
}

