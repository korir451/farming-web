import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import API from '../services/api.js';
import { useAuth } from '../context/AuthContext.jsx';

export default function Login() {
  const navigate = useNavigate();
  const { login } = useAuth();

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const onSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError(null);
    try {
      // Backend will implement POST /api/auth/login
      const res = await API.post('/auth/login', { email, password });
      login(res.data);
      navigate('/dashboard', { replace: true });
    } catch (err) {
      setError(err?.response?.data?.message || 'Login failed');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="grid">
      <div className="card" style={{ padding: 18, maxWidth: 520, margin: '0 auto' }}>
        <h1 style={{ margin: 0, fontSize: 22 }}>Login</h1>
        <p style={{ color: 'var(--muted)', marginTop: 8 }}>Access your farm dashboard.</p>

        <form onSubmit={onSubmit} style={{ marginTop: 14 }}>
          <div className="form-row">
            <div>
              <label style={{ fontWeight: 700, fontSize: 13 }}>Email</label>
              <input
                className="input"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                type="email"
                required
                placeholder="farmer@example.com"
              />
            </div>
            <div>
              <label style={{ fontWeight: 700, fontSize: 13 }}>Password</label>
              <input
                className="input"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                type="password"
                required
                placeholder="••••••••"
              />
            </div>
          </div>

          {error && (
            <div style={{ marginTop: 12, padding: 10, borderRadius: 12, border: '1px solid #fca5a5', background: '#fff7f7', color: '#b91c1c' }}>
              {error}
            </div>
          )}

          <div style={{ display: 'flex', gap: 12, marginTop: 14, flexWrap: 'wrap' }}>
            <button className="primary" disabled={loading} type="submit">
              {loading ? 'Logging in…' : 'Login'}
            </button>
            <Link className="secondary" to="/register" style={{ display: 'inline-flex', alignItems: 'center' }}>
              Create account
            </Link>
          </div>
        </form>
      </div>
    </div>
  );
}

