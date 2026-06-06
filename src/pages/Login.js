import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

const styles = {
  container: {
    flex: 1,
    display: 'flex',
    flexDirection: 'column',
    backgroundColor: '#ffffff',
    padding: '40px 28px 40px',
    minHeight: '844px',
  },
  heading: {
    fontSize: '26px',
    fontWeight: '800',
    color: '#1a1a1a',
    lineHeight: '1.2',
    marginBottom: '12px',
    letterSpacing: '-0.3px',
  },
  subtext: {
    fontSize: '14px',
    color: '#6b6b6b',
    lineHeight: '1.6',
    marginBottom: '36px',
    fontWeight: '400',
  },
  fieldWrapper: {
    position: 'relative',
    marginBottom: '20px',
  },
  fieldLabel: {
    position: 'absolute',
    top: '-9px',
    left: '12px',
    backgroundColor: '#ffffff',
    padding: '0 4px',
    fontSize: '12px',
    fontWeight: '600',
    color: '#6C3FC5',
    zIndex: 1,
  },
  input: {
    width: '100%',
    padding: '14px 14px',
    border: '1.5px solid #d0d0d0',
    borderRadius: '6px',
    fontSize: '14px',
    color: '#1a1a1a',
    outline: 'none',
    fontFamily: 'Inter, sans-serif',
    backgroundColor: '#ffffff',
  },
  btnLogin: {
    width: '100%',
    padding: '16px',
    backgroundColor: '#b0b0b0',
    color: '#ffffff',
    border: 'none',
    borderRadius: '6px',
    fontSize: '15px',
    fontWeight: '600',
    cursor: 'pointer',
    marginTop: '8px',
    letterSpacing: '0.2px',
  },
  btnLoginActive: {
    backgroundColor: '#6C3FC5',
  },
};

function Login() {
  const navigate = useNavigate();
  const [form, setForm] = useState({ email: '', password: '' });
  const [focused, setFocused] = useState({});

  const isActive = form.email.length > 0 && form.password.length > 0;

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = () => {
    if (isActive) navigate('/profile');
  };

  return (
    <div style={styles.container}>
      <h1 style={styles.heading}>
        Signin to your<br />PopX account
      </h1>
      <p style={styles.subtext}>
        Lorem ipsum dolor sit amet, consectetur adipiscing elit,
      </p>

      <div style={styles.fieldWrapper}>
        <span style={styles.fieldLabel}>Email Address</span>
        <input
          type="email"
          name="email"
          placeholder="Enter email address"
          value={form.email}
          onChange={handleChange}
          onFocus={() => setFocused({ ...focused, email: true })}
          onBlur={() => setFocused({ ...focused, email: false })}
          style={{
            ...styles.input,
            borderColor: focused.email ? '#6C3FC5' : '#d0d0d0',
          }}
        />
      </div>

      <div style={styles.fieldWrapper}>
        <span style={styles.fieldLabel}>Password</span>
        <input
          type="password"
          name="password"
          placeholder="Enter password"
          value={form.password}
          onChange={handleChange}
          onFocus={() => setFocused({ ...focused, password: true })}
          onBlur={() => setFocused({ ...focused, password: false })}
          style={{
            ...styles.input,
            borderColor: focused.password ? '#6C3FC5' : '#d0d0d0',
          }}
        />
      </div>

      <button
        style={{
          ...styles.btnLogin,
          ...(isActive ? styles.btnLoginActive : {}),
        }}
        onClick={handleSubmit}
      >
        Login
      </button>
    </div>
  );
}

export default Login;