// Import Link for navigation
import { Link } from 'react-router-dom';

// Navbar component
function Navbar() {
  return (
    // Navigation container
    <nav className='navbar'>

      {/* Website title */}
      <h2>My Shop</h2>

      {/* Navigation links */}
      <div>
          {/* Home page link */}
        <Link to='/'>Home</Link>

        {/* Products page link */}
        <Link to='/products'>Products</Link>

        {/* Login page link */}
        <Link to='/login'>Login</Link>

        {/* Signup page link */}
        <Link to='/signup'>Signup</Link>

      </div>
    </nav>
  );
}
// Export component
export default Navbar;