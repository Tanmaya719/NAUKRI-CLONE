import React, { useEffect, useRef, useState } from 'react'
import Logo from './Logo'
import AnchorNav from './AnchorNav'
import ButtonsNav from './ButtonsNav'
import { FiSearch } from 'react-icons/fi'
import { CiSearch } from 'react-icons/ci'
import { FaChevronDown, FaChevronUp } from 'react-icons/fa'

function LoginPageNavBar() {
 
  return (
    <>
      <nav className='loginPageNav'>
            <div className="leftnav">
              <Logo />
              <AnchorNav />
            </div>
            <div className="middlenav">
              <div className='searchJobNav'>
                <input
                  type="text"
                  placeholder='search jobs here'
                  onFocus={() => setIsFocused(true)}
                />
                <small className='serachfieldIcon'><FiSearch /></small>
              </div>
            </div>
            <div className="rightnav">
              <ButtonsNav />
            </div>

      </nav>
    </>
  )
}

export default LoginPageNavBar