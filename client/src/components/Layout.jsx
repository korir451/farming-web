import { NavLink, Outlet, useNavigate } from 'react-router-dom';
import { useEffect, useMemo, useState } from 'react';
import { useAuth } from '../context/AuthContext.jsx';

const navItems = [
  { to: '/dashboard', label: 'Dashboard' },
  { to: '/crops', label: 'Crops' },
  { to: '/livestock', label: 'Livestock' },
  { to: '/expenses', label: 'Expenses' },
  { to: '/workers', label: 'Workers' },
  { to: '/sales', label: 'Sales' },
  { to: '/reports', label: 'Reports' },
  { to: '/settings', label: 'Settings' }
];

function Sidebar({ token, onLogout }) {
  return (
    <aside className="sidebar">
      <div className="sidebar__brand">
        <div className="brandDot" />
        <div>
          <div style={{ fontWeight: 800, letterSpacing: 0.2 }}>AgroSmart</div>
          <div style={{ fontSize: 12, color: 'var(--muted)' }}>Farm Management</div>
        </div>
      </div>

      <nav className="sidebar__nav">
        {token ? (
          navItems.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              className={({ isActive }) =>
                isActive ? 'navLink navLink--active' : 'navLink'
              }
            >
              {item.label}
            </NavLink>
          ))
        ) : (
          <div style={{ padding: 12, color: 'var(--muted)', fontSize: 14 }}>
            Login to access modules.
          </div>
        )}
      </nav>

      {token && (
        <button className="sidebar__logout" onClick={onLogout} type="button">
          Logout
        </button>
      )}
    </aside>
  );
}

function Topbar({ user, onLogout }) {
  return (
    <header className="topbar">
      <div className="topbar__left">
        <div className="topbar__title">AgroSmart Farm</div>
        <div className="topbar__subtitle">Smart farming management</div>
      </div>

      <div className="topbar__right">
        <div className="userChip">
          <div className="avatar" />
          <div>
            <div style={{ fontWeight: 700, fontSize: 13 }}>{user?.name || 'Farmer'}</div>
            <div style={{ color: 'var(--muted)', fontSize: 12 }}>{user?.role || 'User'}</div>
          </div>
        </div>

        <button className="ghostBtn" onClick={onLogout} type="button">
          Logout
        </button>
      </div>
    </header>
  );
}

export default function Layout() {
  const { token, user, logout } = useAuth();
  const navigate = useNavigate();
  const [isMobileNavOpen, setIsMobileNavOpen] = useState(false);

  useEffect(() => {
    setIsMobileNavOpen(false);
  }, [token]);

  useEffect(() => {
    if (!token) {
      const path = window.location.pathname;
      if (!['/login', '/register'].includes(path)) {
        navigate('/login', { replace: true });
      }
    }
  }, [token, navigate]);

  const onLogout = () => {
    logout();
    navigate('/login', { replace: true });
  };

  const userSafe = useMemo(() => user || null, [user]);

  return (
    <>
      <style>{`
        .appShell{
          min-height: 100vh;
          display: grid;
          grid-template-columns: 280px 1fr;
          background: linear-gradient(180deg, rgba(31,122,58,0.06), transparent 260px), var(--bg);
        }
        .sidebar{
          position: sticky;
          top: 0;
          height: 100vh;
          padding: 18px 14px;
          border-right: 1px solid #e5e7eb;
          background: #fff;
          display: flex;
          flex-direction: column;
          gap: 18px;
        }
        .sidebar__brand{
          display:flex; gap:12px; align-items:center;
          padding: 6px 6px 12px;
        }
        .brandDot{
          width: 16px; height: 16px; border-radius: 6px;
          background: var(--green);
          box-shadow: 0 10px 30px rgba(31,122,58,0.25);
        }
        .sidebar__nav{display:flex; flex-direction:column; gap:6px;}
        .navLink{
          padding: 10px 12px;
          border-radius: 12px;
          color: #111827;
          border: 1px solid transparent;
          font-size: 14px;
        }
        .navLink:hover{
          background: rgba(31,122,58,0.06);
          border-color: rgba(31,122,58,0.12);
        }
        .navLink--active{
          background: rgba(31,122,58,0.10);
          border-color: rgba(31,122,58,0.2);
          font-weight: 700;
        }
        .sidebar__logout{
          margin-top: auto;
          padding: 10px 12px;
          border-radius: 12px;
          background: #fff;
          border: 1px solid #e5e7eb;
          cursor: pointer;
          font-weight: 700;
        }
        .sidebar__logout:hover{background:#f9fafb;}
        .main{padding: 18px 16px 28px;}

        .topbar{
          display:flex; align-items:center; justify-content:space-between;
          background: #fff;
          border: 1px solid #e5e7eb;
          border-radius: 16px;
          padding: 14px 14px;
          margin-bottom: 16px;
          gap: 12px;
        }
        .topbar__left{display:flex; flex-direction:column; gap:2px;}
        .topbar__title{font-weight: 900;}
        .topbar__subtitle{color: var(--muted); font-size: 13px;}
        .topbar__right{display:flex; align-items:center; gap: 12px;}
        .userChip{
          display:flex; align-items:center; gap: 10px;
          border: 1px solid #e5e7eb;
          border-radius: 999px;
          padding: 8px 12px;
          background: #fff;
        }
        .avatar{
          width: 34px; height: 34px; border-radius: 50%;
          background: linear-gradient(135deg, rgba(31,122,58,0.18), rgba(31,122,58,0.40));
          border: 1px solid rgba(31,122,58,0.25);
        }
        .ghostBtn{
          background:#fff;
          border: 1px solid #e5e7eb;
          padding: 10px 12px;
          border-radius: 12px;
          cursor:pointer;
          font-weight:700;
        }
        .ghostBtn:hover{background:#f9fafb;}

        .mobileBar{
          display:none;
          position: sticky;
          top: 0;
          z-index: 5;
          background: #fff;
          border-bottom: 1px solid #e5e7eb;
          padding: 12px 12px;
          justify-content: space-between;
          align-items:center;
          gap: 12px;
          margin: 0 -16px 14px;
          padding-left: 16px;
          padding-right: 16px;
        }
        .menuBtn{
          border: 1px solid #e5e7eb;
          background:#fff;
          padding: 10px 12px;
          border-radius: 12px;
          cursor: pointer;
          font-weight: 800;
        }
        .mobileNavOverlay{display:none;}

        @media (max-width: 900px){
          .appShell{grid-template-columns: 1fr;}
          .sidebar{display:none;}
          .topbar{margin-bottom: 12px;}
          .mobileBar{display:flex;}
          .mobileNavOverlay{
            display:block;
            position: fixed;
            inset: 0;
            background: rgba(17,24,39,0.45);
            z-index: 50;
          }
          .mobileDrawer{
            position: absolute;
            top: 0; left: 0;
            height: 100%;
            width: 280px;
            background:#fff;
            padding: 14px;
            border-right: 1px solid #e5e7eb;
            overflow:auto;
          }
        }
      `}</style>

      <div className="mobileBar">
        <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
          <div className="brandDot" />
          <div style={{ fontWeight: 900 }}>AgroSmart</div>
        </div>

        {token && (
          <button className="menuBtn" type="button" onClick={() => setIsMobileNavOpen(true)}>
            Menu
          </button>
        )}
      </div>

      {isMobileNavOpen && token && (
        <div
          className="mobileNavOverlay"
          role="dialog"
          aria-modal="true"
          onClick={() => setIsMobileNavOpen(false)}
        >
          <div className="mobileDrawer" onClick={(e) => e.stopPropagation()}>
            <Sidebar
              token={token}
              onLogout={() => {
                onLogout();
                setIsMobileNavOpen(false);
              }}
            />
          </div>
        </div>
      )}

      <div className="appShell">
        <Sidebar token={token} onLogout={onLogout} />

        <main className="main">
          {token && <Topbar user={userSafe} onLogout={onLogout} />}
          <div className="container">
            <Outlet />
          </div>
        </main>
      </div>
    </>
  );
}

