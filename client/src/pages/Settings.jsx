export default function Settings() {
  return (
    <div className="grid" style={{ gap: 16 }}>
      <div>
        <div style={{ fontSize: 20, fontWeight: 900 }}>Settings</div>
        <div style={{ color: 'var(--muted)', fontSize: 13, marginTop: 4 }}>Update profile and preferences.</div>
      </div>

      <div className="card" style={{ padding: 16 }}>
        <div style={{ fontWeight: 900 }}>Next</div>
        <div style={{ color: 'var(--muted)', fontSize: 13, marginTop: 6 }}>
          Settings module will be implemented when profile endpoints are available.
        </div>
      </div>
    </div>
  );
}

