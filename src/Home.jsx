import React from 'react';

function Home() {
  return (
    <div style={{ padding: '2rem', textAlign: 'center' }}>
      <h1>Welcome to Sai's Auto Booking App 🛺</h1>
      <p style={{ marginBottom: '1rem' }}>
        Choose your role to get started:
      </p>
      <div style={{ display: 'flex', justifyContent: 'center', gap: '1rem' }}>
        <a href="/register-driver">
          <button style={{ padding: '0.5rem 1rem' }}>Register as Driver</button>
        </a>
        <a href="/register-student">
          <button style={{ padding: '0.5rem 1rem' }}>Register as Student</button>
        </a>
      </div>
    </div>
  );
}

export default Home;
