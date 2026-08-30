import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { User, Lock, Eye, EyeOff, Building2, ShieldCheck, CheckCircle2, Train, ArrowRight } from 'lucide-react';

export default function LoginForm({ selectedDepartment, setSelectedDepartment }) {
  const navigate = useNavigate();
  const [employeeId, setEmployeeId] = useState('ENG001');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(true);
  const [isLoading, setIsLoading] = useState(false);
  const [loginSuccess, setLoginSuccess] = useState(false);

  const departmentsInfo = {
    'Engineering': 'P-Way, Bridges, Track Machines & Civil Works Maintenance',
    'S&T': 'Signal Interlocking, Telecom, Axle Counters & Automatic Block Signaling',
    'Traction': 'Overhead Equipment (OHE), Sub-stations & Power Supply Maintenance',
    'Operating / Control': 'Section Control, Train Movements, Path Allocation & Block Granting',
    'Planning Officer': 'Divisional Sr. DOM / Sr. DEN / Sr. DSTE Block Approval Portal',
  };

  const deptRoutes = {
    'Engineering': '/engineering/dashboard',
    'S&T': '/snt/dashboard',
    'Traction': '/trd/dashboard',
    'Operating / Control': '/operating/dashboard',
    'Planning Officer': '/coming-soon',
  };

  const handleLoginSubmit = (e) => {
    e.preventDefault();
    if (!employeeId || !password || !selectedDepartment) {
      alert('Please fill in your Employee ID, Password, and Department.');
      return;
    }
    setIsLoading(true);
    setTimeout(() => {
      setIsLoading(false);
      setLoginSuccess(true);
      setTimeout(() => {
        setLoginSuccess(false);
        const route = deptRoutes[selectedDepartment] || '/engineering/dashboard';
        navigate(route);
      }, 800);
    }, 800);
  };

  return (
    <div className="form-section">
      <div className="login-card">
        
        {/* Top Header */}
        <div className="card-header">
          <div className="brand-title-badge">
            <Train size={18} color="#1D4ED8" />
            <span>Railway AI Planner</span>
          </div>

          <h2 className="card-title">Welcome Back</h2>
          <p className="card-subtitle">Sign in to continue to the planning platform</p>
        </div>

        {/* Login Success Notification Simulation */}
        {loginSuccess && (
          <div className="login-toast">
            <CheckCircle2 size={18} />
            <span>Authentication Successful! Loading Railway Block Dashboard...</span>
          </div>
        )}

        {/* Form */}
        <form onSubmit={handleLoginSubmit} className="login-form">

          {/* Field 1: Username / Employee ID */}
          <div className="form-group">
            <label className="form-label" htmlFor="employee-id">
              <span>Username / Employee ID</span>
            </label>
            <div className="input-wrapper">
              <User size={18} className="input-icon-left" />
              <input
                id="employee-id"
                type="text"
                className="form-input"
                placeholder="Enter your employee ID"
                value={employeeId}
                onChange={(e) => setEmployeeId(e.target.value)}
                required
                autoComplete="username"
              />
            </div>
          </div>

          {/* Field 2: Password */}
          <div className="form-group">
            <label className="form-label" htmlFor="password">
              <span>Password</span>
            </label>
            <div className="input-wrapper">
              <Lock size={18} className="input-icon-left" />
              <input
                id="password"
                type={showPassword ? 'text' : 'password'}
                className="form-input"
                placeholder="Enter your password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                autoComplete="current-password"
                style={{ paddingRight: '2.8rem' }}
              />
              <button
                type="button"
                className="password-toggle-btn"
                onClick={() => setShowPassword(!showPassword)}
                title={showPassword ? 'Hide password' : 'Show password'}
                aria-label={showPassword ? 'Hide password' : 'Show password'}
              >
                {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
              </button>
            </div>
          </div>

          {/* Field 3: Department Dropdown */}
          <div className="form-group">
            <label className="form-label" htmlFor="department">
              <span>Department</span>
            </label>
            <div className="input-wrapper">
              <Building2 size={18} className="input-icon-left" />
              <select
                id="department"
                className="form-select"
                value={selectedDepartment}
                onChange={(e) => setSelectedDepartment(e.target.value)}
                required
              >
                <option value="" disabled>Select Department ▼</option>
                <option value="Engineering">Engineering</option>
                <option value="S&T">S&T</option>
                <option value="Traction">Traction</option>
                <option value="Operating / Control">Operating / Control</option>
                <option value="Planning Officer">Planning Officer</option>
              </select>
            </div>
          </div>

          {/* Selected Department Info Pill */}
          {selectedDepartment && (
            <div className="dept-info-box">
              <span><strong>Scope:</strong> {departmentsInfo[selectedDepartment]}</span>
            </div>
          )}

          {/* Remember me & Forgot Password */}
          <div className="form-options-row">
            <label className="remember-me-label">
              <input
                type="checkbox"
                className="remember-checkbox"
                checked={rememberMe}
                onChange={(e) => setRememberMe(e.target.checked)}
              />
              <span>Remember me</span>
            </label>

            <a href="#help" className="forgot-link" onClick={(e) => { e.preventDefault(); alert('Please contact your Divisional IT / CRIS Helpdesk administrator.'); }}>
              Help / Forgot Password?
            </a>
          </div>

          {/* Submit Button */}
          <button
            type="submit"
            className="login-submit-btn"
            disabled={isLoading}
          >
            {isLoading ? (
              <span>Authenticating...</span>
            ) : (
              <>
                <span>LOGIN</span>
                <ArrowRight size={18} />
              </>
            )}
          </button>

        </form>

        {/* Footer Security Badges */}
        <div className="card-footer">
          <span className="footer-main-text">Secure Railway Planning Platform</span>
          
          <div className="security-badge-indicator">
            <ShieldCheck size={15} />
            <span>🔒 Secure Login</span>
          </div>
        </div>

      </div>
    </div>
  );
}
