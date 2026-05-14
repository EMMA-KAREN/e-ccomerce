// Import useState hook
import { useState } from 'react';

// Import useNavigate hook
import { useNavigate } from 'react-router-dom';

// Login component
function Login() {

  // Store username
  const [username, setUsername] = useState('');

  // Store password
  const [password, setPassword] = useState('');

  // Navigation hook
  const navigate = useNavigate();

  // Handle login
  const handleLogin = (e) => {

    // Prevent refresh
    e.preventDefault();

    // Get saved user from localStorage
    const savedUser = JSON.parse(localStorage.getItem('user'));

    // Check credentials
     if (
      savedUser &&
      savedUser.username === username &&
      savedUser.password === password
    ) {

      // Success message
      alert('Login successful');

      // Redirect to products page
      navigate('/products');

    } else {

      // Error message
      alert('Invalid credentials');
    }
  };
    return (
    // Main container
    <div className='container'>

      {/* Page heading */}
      <h1>Login</h1>

      {/* Login form */}
      <form onSubmit={handleLogin}>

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
         {/* Login button */}
        <button type='submit'>Login</button>

      </form>
    </div>
  );
}

// Export component
export default Login;