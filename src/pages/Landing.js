import React from 'react';
import { useNavigate } from 'react-router-dom';

const styles = {
  container: {
    flex: 1,
    display: 'flex',
    flexDirection: 'column',
    backgroundColor: '#ffffff',
    minHeight: '844px',
  },
  spacer: {
    flex: 1,
  },
  bottomSection: {
    padding: '28px 28px 40px',
    backgroundColor: '#ffffff',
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
    marginBottom: '32px',
    fontWeight: '400',
  },
  btnPrimary: {
    width: '100%',
    padding: '16px',
    backgroundColor: '#6C3FC5',
    color: '#ffffff',
    border: 'none',
    borderRadius: '6px',
    fontSize: '15px',
    fontWeight: '600',
    cursor: 'pointer',
    marginBottom: '12px',
    letterSpacing: '0.2px',
  },
  btnSecondary: {
    width: '100%',
    padding: '16px',
    backgroundColor: '#d9ccf0',
    color: '#4a2d8a',
    border: 'none',
    borderRadius: '6px',
    fontSize: '15px',
    fontWeight: '600',
    cursor: 'pointer',
    letterSpacing: '0.2px',
  },
};

function Landing() {
  const navigate = useNavigate();

  return (
    <div style={styles.container}>
      <div style={styles.spacer} />
      <div style={styles.bottomSection}>
        <h1 style={styles.heading}>Welcome to PopX</h1>
        <p style={styles.subtext}>
          Lorem ipsum dolor sit amet, consectetur adipiscing elit,
        </p>
        <button style={styles.btnPrimary} onClick={() => navigate('/signup')}>
          Create Account
        </button>
        <button style={styles.btnSecondary} onClick={() => navigate('/login')}>
          Already Registered? Login
        </button>
      </div>
    </div>
  );
}

export default Landing;