import logo from './logo.svg';
import './App.css';
import RestaurantList from './components/RestaurantList';
import { BrowserRouter, Route, Link, Routes } from 'react-router-dom';
import RestaurantDetail from './components/RestaurantDetail';
import RestaurantSearch from './components/RestaurantSearch';
import RestaurantCreate from './components/RestaurantCreate';
import RestaurantUpdate from './components/RestaurantUpdate';
import Home from './components/Home';
import { Container, Nav, Navbar } from 'react-bootstrap';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import {  } from '@fortawesome/free-solid-svg-icons';
import { faPen } from '@fortawesome/free-solid-svg-icons/faPen';
import Login from './components/Login';
import Menu from './components/Menu';
import Logout from './components/Logout';
import Protected from './components/Protected';

function App() {
  return (
    <div>
      <BrowserRouter>
        <Routes>
          <Route path='/' element={<Home/>}></Route>
          <Route path='/login' element={<Login/>}></Route>
          <Route path='/logout' element={<Logout/>}></Route>
          <Route path='/list' element={<Protected><RestaurantList /></Protected>}></Route>
          <Route path='/detail' element={<Protected><RestaurantDetail /></Protected>}></Route>
          <Route path='/search' element={<Protected><RestaurantSearch /></Protected>}></Route>
          <Route path='/create' element={<Protected><RestaurantCreate /></Protected>}></Route>
          <Route path='/update/:id' element={<Protected><RestaurantUpdate /></Protected>}></Route>
        </Routes>
      </BrowserRouter>
    </div>
  );
}

export default App;
