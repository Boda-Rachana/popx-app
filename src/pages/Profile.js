import React from 'react';

const CameraIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="white" xmlns="http://www.w3.org/2000/svg">
    <path d="M12 15.5a3.5 3.5 0 1 0 0-7 3.5 3.5 0 0 0 0 7z" />
    <path d="M20 4h-3.17L15 2H9L7.17 4H4a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V6a2 2 0 0 0-2-2zm-8 13a5 5 0 1 1 0-10 5 5 0 0 1 0 10z" />
  </svg>
);

const styles = {
  container: {
    flex: 1,
    display: 'flex',
    flexDirection: 'column',
    backgroundColor: '#f5f5f5',
    minHeight: '844px',
  },
  header: {
    backgroundColor: '#ffffff',
    padding: '24px 20px 20px',
    borderBottom: '1px solid #ebebeb',
  },
  headerTitle: {
    fontSize: '17px',
    fontWeight: '700',
    color: '#1a1a1a',
  },
  card: {
    backgroundColor: '#ffffff',
    padding: '24px 20px',
    borderBottom: '1.5px dashed #e0e0e0',
  },
  userRow: {
    display: 'flex',
    alignItems: 'center',
    gap: '16px',
    marginBottom: '20px',
  },
  avatarWrapper: {
    position: 'relative',
    flexShrink: 0,
  },
  avatarPlaceholder: {
    width: '68px',
    height: '68px',
    borderRadius: '50%',
    background: 'linear-gradient(135deg, #c9b8d4, #a889c7)',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    color: '#ffffff',
    fontSize: '22px',
    fontWeight: '700',
  },
  cameraBadge: {
    position: 'absolute',
    bottom: '0',
    right: '0',
    width: '24px',
    height: '24px',
    backgroundColor: '#6C3FC5',
    borderRadius: '50%',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    border: '2px solid #ffffff',
    cursor: 'pointer',
  },
  userInfo: {
    flex: 1,
  },
  userName: {
    fontSize: '16px',
    fontWeight: '700',
    color: '#1a1a1a',
    marginBottom: '4px',
  },
  userEmail: {
    fontSize: '13px',
    color: '#5a5a5a',
    fontWeight: '400',
  },
  bio: {
    fontSize: '13.5px',
    color: '#4a4a4a',
    lineHeight: '1.7',
    fontWeight: '400',
  },
  lowerCard: {
    backgroundColor: '#ffffff',
    flex: 1,
  },
};

function Profile() {
  const user = {
    name: 'Marry Doe',
    email: 'Marry@Gmail.Com',
    bio: 'Lorem Ipsum Dolor Sit Amet, Consetetur Sadipscing Elitr, Sed Diam Nonumy Eirmod Tempor Invidunt Ut Labore Et Dolore Magna Aliquyam Erat, Sed Diam',
  };

  const initials = user.name
    .split(' ')
    .map((n) => n[0])
    .join('')
    .toUpperCase();

  return (
    <div style={styles.container}>
      <div style={styles.header}>
        <span style={styles.headerTitle}>Account Settings</span>
      </div>

      <div style={styles.card}>
        <div style={styles.userRow}>
          <div style={styles.avatarWrapper}>
            <div style={styles.avatarPlaceholder}>{initials}</div>
            <div style={styles.cameraBadge}>
              <CameraIcon />
            </div>
          </div>
          <div style={styles.userInfo}>
            <div style={styles.userName}>{user.name}</div>
            <div style={styles.userEmail}>{user.email}</div>
          </div>
        </div>
        <p style={styles.bio}>{user.bio}</p>
      </div>

      <div style={styles.lowerCard} />
    </div>
  );
}

export default Profile;