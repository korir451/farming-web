export default function Reports() {
  return (
    <div className="grid" style={{ gap: 16 }}>
      <div>
        <div style={{ fontSize: 20, fontWeight: 900 }}>Reports</div>
        <div style={{ color: 'var(--muted)', fontSize: 13, marginTop: 4 }}>Monthly summaries and profit calculations.</div>
      </div>

      <div className="card" style={{ padding: 16 }}>
        <div style={{ fontWeight: 900 }}>Next</div>
        <div style={{ color: 'var(--muted)', fontSize: 13, marginTop: 6 }}>
          Chart/report endpoints will be wired after backend report logic is added.
        </div>
      </div>
    </div>
  );
}

