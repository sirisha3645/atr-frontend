import React from 'react';

function Navbar() {
  return (
    <nav>
      <a href="/">Home</a> | 
      <a href="/register-driver">Driver Register</a> | 
      <a href="/register-student">Student Register</a> | 
      <a href="/search-route">Search Route</a> | 
      <a href="/student-history">Student History</a> | 
      <a href="/driver-history">Driver History</a>
    </nav>
  );
}

export default Navbar;

