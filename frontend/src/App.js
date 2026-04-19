import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Login from './pages/Login'
import Register from './pages/Register'
import Nav from './component/Nav'
import Dashbord from './pages/Dashbord'
import Search from './pages/Search'
import Admin from './pages/Admin'
import Splash from './pages/splash_screen'
import './App.css';

function App() {
  return (
    <Router>
      <Routes>
        <Route path='/register' element={<Register/>} ></Route>
        <Route path='/login' element={<Login/>}></Route>
        <Route path='/nav' element={<Nav/>}></Route>
        <Route path='/' element={<Dashbord/>}></Route>
        <Route path='/search' element={<Search/>}></Route>
        <Route path='/admin' element={<Admin/>}></Route>
        <Route path='/d' element={<Splash/>}></Route>
      </Routes>
    </Router>
  );
}

export default App;
