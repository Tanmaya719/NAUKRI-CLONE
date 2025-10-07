import { useState } from 'react'
import './App.css'
import "../src/assets/style.css";
import Navbar from './NaukriHomePages/CommonComponent/Navbar';
import RegisterPage from './NaukriHomePages/Pages/RegisterPage';
import LoginPageContainer from './NaukriHomePages/Pages/LoginPageContainer';
import { Route, Routes } from 'react-router-dom';
import NaukriMainPage from './NaukriHomePages/Pages/NaukriMainPage';
import NavResponsive from './NaukriHomePages/CommonComponent/NavResponsive';
import LoginPageResponsive from './NaukriHomePages/CommonComponent/LoginPageResponsive';
import RegisterFormResponsive from './NaukriHomePages/CommonComponent/RegisterFormResponsive';

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
     
      <Routes>     
        <Route path='/' element={<NaukriMainPage/>} />
        <Route path='/register' element={<RegisterPage/>}  />
        <Route path='/loginPage' element={<LoginPageContainer/>} />
        <Route path='/loginResponsive' element={<LoginPageResponsive/>}/>
        <Route path='/registerResponsive' element={<RegisterFormResponsive/>}/>
      </Routes>
    </>
  )
}

export default App
