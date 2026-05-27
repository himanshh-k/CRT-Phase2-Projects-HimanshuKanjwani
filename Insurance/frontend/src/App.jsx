import { BrowserRouter as Router, Routes, Route, NavLink } from 'react-router-dom';
import './App.css';
import Dashboard from './pages/Dashboard';
import Customers from './pages/Customers';
import Policies from './pages/Policies';
import Claims from './pages/Claims';
import Payments from './pages/Payments';

function App() {
  return (
    <Router>
      <div className="app-layout">
        <aside className="sidebar glass-panel">
          <div className="sidebar-logo">Insurance</div>
          <nav className="sidebar-nav">
            <NavLink to="/" className={({isActive}) => isActive ? "nav-item active" : "nav-item"}>Dashboard</NavLink>
            <NavLink to="/customers" className={({isActive}) => isActive ? "nav-item active" : "nav-item"}>Customers</NavLink>
            <NavLink to="/policies" className={({isActive}) => isActive ? "nav-item active" : "nav-item"}>Policies</NavLink>
            <NavLink to="/claims" className={({isActive}) => isActive ? "nav-item active" : "nav-item"}>Claims</NavLink>
            <NavLink to="/payments" className={({isActive}) => isActive ? "nav-item active" : "nav-item"}>Payments</NavLink>
          </nav>
        </aside>
        
        <main className="main-content">
          <header className="page-header">
            <div>
              <h1 style={{fontSize: '1.2rem', color: 'var(--text-secondary)', fontWeight: 400}}>Welcome back, Admin</h1>
            </div>
            <div>
              <button className="btn-primary" style={{padding: '0.5rem 1rem'}}>Profile</button>
            </div>
          </header>
          
          <Routes>
            <Route path="/" element={<Dashboard />} />
            <Route path="/customers" element={<Customers />} />
            <Route path="/policies" element={<Policies />} />
            <Route path="/claims" element={<Claims />} />
            <Route path="/payments" element={<Payments />} />
          </Routes>
        </main>
      </div>
    </Router>
  );
}

export default App;
