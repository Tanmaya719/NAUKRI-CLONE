import React, { useState } from 'react';
import { MdOutlineKeyboardArrowDown } from 'react-icons/md';
import LoginSidebar from '../Pages/LoginSidebar';

function ButtonsNav() {
  const [showLoginSidebar, setShowLoginSidebar] = useState(false);

  return (
    <>
      <button type='button' className='loginBTNNav' onClick={() => setShowLoginSidebar(true)}>
        <a href="#">Login</a>
      </button>
      <button type='submit' className='registerBTNNav'>
        <a href="/register">Register</a>
      </button>

      <ul>
        <li className='dropdown'>
          <a href="#">For employers</a>
          <b><MdOutlineKeyboardArrowDown /></b>
          <div className="empdropdown">
            <ul>
              <li><a href="#">Buy Online</a></li>
              <li><a href="#">Naukri Talent Cloud</a></li>
              <li><a href="#">Employer Login</a></li>
            </ul>
          </div>
        </li>
      </ul>

      {showLoginSidebar && (
        <LoginSidebar onClose={() => setShowLoginSidebar(false)} />
      )}
    </>
  );
}

export default ButtonsNav;
