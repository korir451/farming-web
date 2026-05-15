export default function Sales() {
  return (
    <div className="grid" style={{ gap: 16 }}>
      <div>
        <div style={{ fontSize: 20, fontWeight: 900 }}>Sales & Profit</div>
        <div style={{ color: 'var(--muted)', fontSize: 13, marginTop: 4 }}>Track product sales and revenue.</div>
      </div>

      <div className="card" style={{ padding: 16 }}>
        <div style={{ fontWeight: 900 }}>Next</div>
        <div style={{ color: 'var(--muted)', fontSize: 13, marginTop: 6 }}>
          Sales/profit forms and reporting charts will be added after backend modules are implemented.
        </div>
      </div>
    </div>
  );
}

