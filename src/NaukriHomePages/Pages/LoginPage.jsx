import React, { useState } from 'react';
import { IoCheckmark } from 'react-icons/io5';
import { images } from '../../assets/Images/Image';

function LoginPage() {
    const [showPassword, setShowPassword] = useState(false);
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [errors, setErrors] = useState({});
    const [matchStatus, setMatchStatus] = useState('');

    const validate = () => {
        const newErrors = {};
        if (!email.trim()) newErrors.email = "Email ID/Username cannot be left blank";
        if (!password.trim()) newErrors.password = "Password cannot be left blank";
        setErrors(newErrors);
        return Object.keys(newErrors).length === 0;
    };

    const handleInputChange = (e, field) => {
        const value = e.target.value;

        if (field === 'email') {
            setEmail(value);
        } else if (field === 'password') {
            setPassword(value);
        }

        checkLocalStorage(field === 'email' ? value : email, field === 'password' ? value : password);
    };

    const checkLocalStorage = (inputEmail, inputPassword) => {
        const userData = JSON.parse(localStorage.getItem('naukri_user_data'));

        if (!userData) {
            setMatchStatus('No user data found in localStorage.');
            return;
        }

        if (inputEmail && inputPassword) {
            if (userData.email === inputEmail && userData.password === inputPassword) {
                setMatchStatus('✅ Credentials match');
            } else {
                setMatchStatus('❌ Credentials do not match');
            }
        } else {
            setMatchStatus('');
        }
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        if (validate()) {
            checkLocalStorage(email, password);
        }
    };

    return (
        <>
            <div className="loginPage">
                <div className="loginContainer">
                    <h3>New to Naukri?</h3>
                    <ul>
                        <li><IoCheckmark className='loginCheckIcon' /><p>One click apply using naukri profile</p></li>
                        <li><IoCheckmark className='loginCheckIcon' /><p>Get relevant job recommendation</p></li>
                        <li><IoCheckmark className='loginCheckIcon' /><p>Showcase profile to top companies and consultants</p></li>
                        <li><IoCheckmark className='loginCheckIcon' /><p>Know application status on applied jobs</p></li>
                    </ul>
                    <button type='submit'>
                        <a href="#">Register for Free</a>
                    </button>
                    <img src={images.Naukri_loginPage_img} alt="" />
                </div>
            </div>

            <form className='loginPageForm' onSubmit={handleSubmit}>
                <h2 className="loginPageForm-title">Login</h2>

                <label className="loginPageForm-label">Email ID / Username</label>
                <input
                    type="text"
                    placeholder="Enter Email ID / Username"
                    className="loginPageForm-input"
                    value={email}
                    onChange={(e) => handleInputChange(e, 'email')}
                    onBlur={validate}
                />
                {errors.email && <div className="loginPageForm-error">{errors.email}</div>}

                <label className="loginPageForm-label">Password</label>
                <div className="loginPageForm-passwordContainer">
                    <input
                        type={showPassword ? "text" : "password"}
                        placeholder="Enter Password"
                        className="loginPageForm-input"
                        value={password}
                        onChange={(e) => handleInputChange(e, 'password')}
                        onBlur={validate}
                    />
                    <span className="loginPageForm-toggle" onClick={() => setShowPassword(!showPassword)}>
                        {showPassword ? 'Hide' : 'Show'}
                    </span>
                </div>
                {errors.password && <div className="loginPageForm-error">{errors.password}</div>}

                {matchStatus && <div className="loginPageForm-matchStatus">{matchStatus}</div>}

                <a href="#" className="loginPageForm-forgotPassword">Forgot Password?</a>

                <button className="loginPageForm-loginBtn" type="submit">
                   <a href="#"> Login</a>
                </button>

                <a href="#" className="loginPageForm-otpLogin">Use OTP to Login</a>

                <div className="loginPageForm-divider">
                    <hr /><span>Or</span><hr />
                </div>

                <button className="loginPageForm-googleBtn">
                    <img src={images.Google_img} alt="G" />
                    <a href="#">Sign in with Google</a>
                </button>
            </form>
        </>
    );
}

export default LoginPage;
