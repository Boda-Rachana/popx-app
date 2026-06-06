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
    marginBottom: '30px',
    letterSpacing: '-0.3px',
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
  requiredStar: {
    color: '#e53e3e',
    marginLeft: '1px',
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
  radioGroup: {
    marginBottom: '28px',
  },
  radioLabel: {
    fontSize: '14px',
    color: '#1a1a1a',
    fontWeight: '500',
    marginBottom: '12px',
    display: 'block',
  },
  radioOptions: {
    display: 'flex',
    gap: '28px',
    alignItems: 'center',
  },
  radioOption: {
    display: 'flex',
    alignItems: 'center',
    gap: '8px',
    cursor: 'pointer',
  },
  radioInput: {
    width: '18px',
    height: '18px',
    accentColor: '#6C3FC5',
    cursor: 'pointer',
  },
  radioText: {
    fontSize: '14px',
    color: '#1a1a1a',
    fontWeight: '400',
  },
  btnCreate: {
    width: '100%',
    padding: '16px',
    backgroundColor: '#6C3FC5',
    color: '#ffffff',
    border: 'none',
    borderRadius: '6px',
    fontSize: '15px',
    fontWeight: '600',
    cursor: 'pointer',
    marginTop: 'auto',
    letterSpacing: '0.2px',
  },
  spacer: {
    flex: 1,
  },
};

function Signup() {
  const navigate = useNavigate();
  const [form, setForm] = useState({
    fullName: '',
    phone: '',
    email: '',
    password: '',
    companyName: '',
    isAgency: 'yes',
  });
  const [focused, setFocused] = useState({});

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const fields = [
    { name: 'fullName',    label: 'Full Name',     type: 'text',     required: true  },
    { name: 'phone',       label: 'Phone number',  type: 'tel',      required: true  },
    { name: 'email',       label: 'Email address', type: 'email',    required: true  },
    { name: 'password',    label: 'Password',      type: 'password', required: true  },
    { name: 'companyName', label: 'Company name',  type: 'text',     required: false },
  ];

  return (
    <div style={styles.container}>
      <h1 style={styles.heading}>
        Create your<br />PopX account
      </h1>

      {fields.map((field) => (
        <div key={field.name} style={styles.fieldWrapper}>
          <span style={styles.fieldLabel}>
            {field.label}
            {field.required && <span style={styles.requiredStar}>*</span>}
          </span>
          <input
            type={field.type}
            name={field.name}
            placeholder="Marry Doe"
            value={form[field.name]}
            onChange={handleChange}
            onFocus={() => setFocused({ ...focused, [field.name]: true })}
            onBlur={() => setFocused({ ...focused, [field.name]: false })}
            style={{
              ...styles.input,
              borderColor: focused[field.name] ? '#6C3FC5' : '#d0d0d0',
            }}
          />
        </div>
      ))}

      <div style={styles.radioGroup}>
        <span style={styles.radioLabel}>
          Are you an Agency?<span style={styles.requiredStar}>*</span>
        </span>
        <div style={styles.radioOptions}>
          <label style={styles.radioOption}>
            <input
              type="radio"
              name="isAgency"
              value="yes"
              checked={form.isAgency === 'yes'}
              onChange={handleChange}
              style={styles.radioInput}
            />
            <span style={styles.radioText}>Yes</span>
          </label>
          <label style={styles.radioOption}>
            <input
              type="radio"
              name="isAgency"
              value="no"
              checked={form.isAgency === 'no'}
              onChange={handleChange}
              style={styles.radioInput}
            />
            <span style={styles.radioText}>No</span>
          </label>
        </div>
      </div>

      <div style={styles.spacer} />

      <button
        style={styles.btnCreate}
        onClick={() => navigate('/profile')}
      >
        Create Account
      </button>
    </div>
  );
}

export default Signup;