import React from 'react'
import { images } from '../../assets/Images/Image'
import Logo from './Logo'


function RegisterNavBar() {
  return (
    <>
    <nav className='registerNav'>
        <Logo />
        <p>Already Registerd?<a href="/loginPage">Login</a> here</p>
    </nav>
    </>
  )
}

export default RegisterNavBar