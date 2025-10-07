import React from 'react';
import { FaCheckCircle } from 'react-icons/fa';
import { images } from '../../assets/Images/Image';

const RegisterCard = () => {
  return (
    <div className='leftRegisterContainer'>
      <div className="register-card">
        <img
          src={images.naukri_register_card_img}
          alt="Illustration"
        />
        <h3>On registering, you can</h3>
        <ul>
          <li><FaCheckCircle className="icon" />Build your profile and let recruiters find you</li>
          <li><FaCheckCircle className="icon" />Get job postings delivered right to your email</li>
          <li><FaCheckCircle className="icon" />Find a job and grow your career</li>
        </ul>
      </div>
    </div>

  );
};

export default RegisterCard;
