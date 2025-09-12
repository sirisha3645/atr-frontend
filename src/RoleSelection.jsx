import React from 'react';
import { useNavigate } from 'react-router-dom';

function RoleSelection() {
  const navigate = useNavigate();

  return (
    <div style={{ padding: '2rem', textAlign: 'center' }}>
      <h1>Choose Your Role</h1>
      <p style={{ marginBottom: '1rem' }}>Please select how you want to use the app:</p>
      <div style={{ display: 'flex', justifyContent: 'center', gap: '1rem' }}>
        <button
          onClick={() => navigate('/register-driver')}
          style={{ padding: '0.5rem 1rem' }}
        >
          Register as Driver
        </button>
        <button
          onClick={() => navigate('/register-student')}
          style={{ padding: '0.5rem 1rem' }}
        >
          Register as Student
        </button>
      </div>
    </div>
  );
}

export default RoleSelection;

