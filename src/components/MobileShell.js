import React from 'react';

const styles = {
  wrapper: {
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    minHeight: '100vh',
    backgroundColor: '#d1d1d1',
    padding: '20px',
  },
  phone: {
    width: '390px',
    minHeight: '844px',
    backgroundColor: '#ffffff',
    borderRadius: '40px',
    boxShadow: '0 30px 80px rgba(0,0,0,0.25), 0 0 0 1px rgba(0,0,0,0.08)',
    overflow: 'hidden',
    position: 'relative',
    display: 'flex',
    flexDirection: 'column',
  },
};

function MobileShell({ children }) {
  return (
    <div style={styles.wrapper}>
      <div style={styles.phone}>
        {children}
      </div>
    </div>
  );
}

export default MobileShell;