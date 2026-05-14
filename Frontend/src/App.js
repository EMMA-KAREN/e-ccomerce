import {Routes , Route} from 'react-router-dom';
import './App.css';
// import pages
import Home from "./pages/Home";
import Login from "./pages/Login";
import Signup from "./pages/Signup"
import Products from "./pages/Products"

// import component
import Navbar from "./component/Navbar"

function App() {
  return(
    // component
    <div>
      < Navbar />
    
{/* // pages Routes */}
    <Routes>
      {/*home  */}
      <Route path ='/' element ={<Home />} />
      {/* LOGIN */}
      <Route path ='/login' element ={<Login />} />
      {/* Signup */}
      <Route path ='/signup' element ={<Signup />} />
      {/* product */}
      <Route path ='/products' element ={<Products />} />
    </Routes>
    </div>
  )
}

export default App;
