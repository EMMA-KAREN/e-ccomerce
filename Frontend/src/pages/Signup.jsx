// Import useState hook
import { useState } from 'react';

// Import useNavigate for redirecting
import { useNavigate } from 'react-router-dom';

// Signup component
function Signup() {

  // Store username input
  const [username, setUsername] = useState('');

  // Store password input
  const [password, setPassword] = useState('');

  // Navigation hook
  const navigate = useNavigate();

  // Handle signup
  const handleSignup = (e) => {

    // Prevent page refresh
    e.preventDefault();

    // Save user data in localStorage
    localStorage.setItem(
      'user',
      JSON.stringify({ username, password })
    );
      // Show success message
    alert('Signup successful');

    // Redirect to login page
    navigate('/login');
  };

  return (
    // Form container
    <div className='container'>

      {/* Page heading */}
      <h1>Signup</h1>

      {/* Signup form */}
      <form onSubmit={handleSignup}>

        {/* Username input */}
        <input
          type='text'
          placeholder='Enter username'
          value={username}
          onChange={(e) => setUsername(e.target.value)}
        />

        {/* Password input */}
        <input
          type='password'
          placeholder='Enter password'
            value={password}
          onChange={(e) => setPassword(e.target.value)}
        />

        {/* Submit button */}
        <button type='submit'>Signup</button>

      </form>
    </div>
  );
}

// Export component
export default Signup;