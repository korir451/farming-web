import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import API from '../services/api.js';
import { useAuth } from '../context/AuthContext.jsx';

export default function Register() {
  const navigate = useNavigate();
  const { login } = useAuth();

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [role, setRole] = useState('farmer');

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const onSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError(null);

    try {
      const res = await API.post('/auth/register', { name, email, password, role });
      // Assume backend returns token+user
      login(res.data);
      navigate('/dashboard', { replace: true });
    } catch (err) {
      setError(err?.response?.data?.message || 'Registration failed');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="grid">
      <div className="card" style={{ padding: 18, maxWidth: 520, margin: '0 auto' }}>
        <h1 style={{ margin: 0, fontSize: 22 }}>Create Account</h1>
        <p style={{ color: 'var(--muted)', marginTop: 8 }}>Register to manage your farm digitally.</p>

        <form onSubmit={onSubmit} style={{ marginTop: 14 }}>
          <div className="form-row">
            <div>
              <label style={{ fontWeight: 700, fontSize: 13 }}>Name</label>
              <input
                className="input"
                value={name}
                onChange={(e) => setName(e.target.value)}
                type="text"
                required
                placeholder="John Doe"
              />
            </div>
            <div>
              <label style={{ fontWeight: 700, fontSize: 13 }}>Role</label>
              <select className="input" value={role} onChange={(e) => setRole(e.target.value)}>
                <option value="farmer">Farmer</option>
                <option value="admin">Admin</option>
              </select>
            </div>
          </div>

          <div className="form-row" style={{ marginTop: 12 }}>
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
              {loading ? 'Creating…' : 'Register'}
            </button>
            <Link className="secondary" to="/login" style={{ display: 'inline-flex', alignItems: 'center' }}>
              I have an account
            </Link>
          </div>
        </form>
      </div>
    </div>
  );
}

