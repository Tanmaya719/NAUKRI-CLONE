import React, { useState } from 'react';
import { FcGoogle } from 'react-icons/fc';
import { FaWhatsapp } from 'react-icons/fa';
import { GoArrowLeft } from 'react-icons/go';

function LoginPageResponsive() {
  const [loginType, setLoginType] = useState('email'); // email or username
  const [showPassword, setShowPassword] = useState(false);
  const [formData, setFormData] = useState({ identifier: '', password: '' });
  const [errors, setErrors] = useState({});
  const [loginSuccess, setLoginSuccess] = useState('');

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
    setErrors({ ...errors, [e.target.name]: '' });
    setLoginSuccess('');
  };

  const handleBlur = (e) => {
    const { name, value } = e.target;
    if (!value.trim()) {
      setErrors((prev) => ({
        ...prev,
        [name]: name === 'identifier'
          ? `${loginType === 'email' ? 'Email' : 'Username'} cannot be left blank`
          : 'Password cannot be left blank',
      }));
    }
  };

  const validateForm = () => {
    const newErrors = {};
    if (!formData.identifier.trim()) {
      newErrors.identifier = `${loginType === 'email' ? 'Email' : 'Username'} cannot be left blank`;
    }
    if (!formData.password.trim()) {
      newErrors.password = 'Password cannot be left blank';
    }
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validateForm()) return;

    const storedData = JSON.parse(localStorage.getItem('naukri_user_data'));
    if (!storedData) {
      setErrors({
        identifier: 'No user data found',
        password: 'No user data found'
      });
      return;
    }

    const isValid =
      storedData.password === formData.password &&
      storedData[loginType] === formData.identifier;

    if (isValid) {
      setLoginSuccess('Login successful!');
    } else {
      setErrors({
        identifier: 'Invalid credentials',
        password: 'Invalid credentials',
      });
    }
  };

  return (
    <div className="loginPageresponsive">
      <a href="#"><GoArrowLeft /></a>

      <div className="loginPageresponsive-header">
        <h3 className="loginPageResponsive-heading">Login to Naukri</h3>
        <a href="#">REGISTER FOR FREE</a>
      </div>

      <div className="loginPageResponsive-method-toggle">
        <label className={loginType === 'email' ? 'active' : ''}>
          <input
            type="radio"
            name="loginType"
            checked={loginType === 'email'}
            onChange={() => {
              setLoginType('email');
              setErrors({});
              setFormData({ ...formData, identifier: '' });
            }}
          />
          EMAIL
        </label>
        <label className={loginType === 'username' ? 'active' : ''}>
          <input
            type="radio"
            name="loginType"
            checked={loginType === 'username'}
            onChange={() => {
              setLoginType('username');
              setErrors({});
              setFormData({ ...formData, identifier: '' });
            }}
          />
          USERNAME
        </label>
      </div>

      <form className="loginPageResponsive-form" onSubmit={handleSubmit}>
        <div className={`loginPageResponsive-form-input ${errors.identifier ? 'error' : ''}`}>
          <label>{loginType === 'email' ? 'Email Address' : 'Username'}</label>
          <input
            type="text"
            name="identifier"
            value={formData.identifier}
            onChange={handleChange}
            onBlur={handleBlur}
          />
          {errors.identifier && <p className="error-message">{errors.identifier}</p>}
        </div>

        <div className={`loginPageResponsive-form-input ${errors.password ? 'error' : ''}`}>
          <label>Password</label>
          <div className="loginPageResponsive-form-PW">
            <input
              type={showPassword ? 'text' : 'password'}
              name="password"
              value={formData.password}
              onChange={handleChange}
              onBlur={handleBlur}
            />
            <button
              type="button"
              onClick={() => setShowPassword(!showPassword)}
            >
              {showPassword ? 'Hide' : 'Show'}
            </button>
          </div>
          {errors.password && <p className="error-message">{errors.password}</p>}
          <span>
            <a href="#" className="loginPageResponsive-form-forgotPassword">Forgot Password</a>
          </span>
        </div>

        <button type="submit" className="loginPageResponsive-login-btn">LOGIN</button>

        {loginSuccess && <p className="success-message">{loginSuccess}</p>}

        <a href="#" className="loginPageResponsive-otp-login">USE OTP TO LOGIN</a>

        <div className="loginPageResponsive-divider"><span>or</span></div>

        <button className="loginPageResponsive-social-btn-google">
          <FcGoogle size={20} /> <a href="#">Sign in with Google</a>
        </button>
        <button className="loginPageResponsive-social-btn-whatsapp">
          <FaWhatsapp color="#25D366" size={20} /> <a href="#">Sign in with Whatsapp</a>
        </button>
      </form>
    </div>
  );
}

export default LoginPageResponsive;
