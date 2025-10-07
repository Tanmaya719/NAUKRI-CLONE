import React from 'react'
import Logo from './Logo'
import AnchorNav from './AnchorNav'
import ButtonsNav from './ButtonsNav'
import NavResponsive from './NavResponsive'

function Navbar() {
  return (
    <>
    <nav className='mainNav'>
      <div className="leftnav">
        <Logo/>
        <AnchorNav/>
      </div>
      <div className="rightnav">
        <ButtonsNav/>
      </div>
    </nav>

    {/* Responsive navbar */}
    <NavResponsive/>
    
    </>
  )
}

export default Navbar