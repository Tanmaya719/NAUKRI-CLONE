import React, { useState } from 'react';
import { RxCross1 } from 'react-icons/rx';
import { images } from '../../assets/Images/Image';

function LoginSidebar({onClose}) {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [showPassword, setShowPassword] = useState(false);
    const [errors, setErrors] = useState({});
    const [touched, setTouched] = useState({});
    const [loginStatus, setLoginStatus] = useState(null); 
    const [showLogin, setShowLogin] = useState(false);

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    const validateField = (name, value) => {
        let error = '';

        if (name === 'email') {
            if (!value.trim()) {
                error = 'Please enter your Email ID / Username';
            } else if (!emailRegex.test(value) && value.indexOf(' ') === -1) {
                // todo Allow username as fallback if it has no space and not an email
                error = '';
            } else if (!emailRegex.test(value)) {
                error = 'Please enter a valid email address or username';
            }
        }

        if (name === 'password') {
            if (!value) {
                error = 'Please enter your Password';
            } else if (value.length < 6) {
                error = 'Password must be at least 6 characters';
            }
        }

        return error;
    };

    const handleBlur = (e) => {
        const { name, value } = e.target;
        setTouched({ ...touched, [name]: true });
        const error = validateField(name, value);
        setErrors({ ...errors, [name]: error });
    };

    const handleChange = (e) => {
        const { name, value } = e.target;
        if (errors[name]) {
            const newError = validateField(name, value);
            setErrors({ ...errors, [name]: newError });
        }

        if (name === 'email') setEmail(value);
        if (name === 'password') setPassword(value);
    };

    const handleSubmit = (e) => {
        e.preventDefault();

        const newErrors = {
            email: validateField('email', email),
            password: validateField('password', password)
        };

        setErrors(newErrors);
        setTouched({ email: true, password: true });

        if (newErrors.email || newErrors.password) return;

        //! Check credentials from localStorage
        const storedUsers = JSON.parse(localStorage.getItem("naukri_user_data")) || [];

        const matchedUser = storedUsers.find(user =>
            (naukri_user_data.email === email || naukri_user_data.name === email) &&
            naukri_user_data.password === password
        );

        if (matchedUser) {
            setLoginStatus("✅ Login successful!");
            console.log("User logged in:", matchedUser);
            //todo You could also redirect or store session here
        } else {
            setLoginStatus("❌ Invalid email/username or password.");
        }
    };

    return (
       <>
       <div className="loginsidebar">
         <form className="loginsidebar-form" onSubmit={handleSubmit} noValidate>
            <span className="cross-icon" onClick={onClose}><RxCross1 /></span>
            <div>
                <h3>Login</h3>
                <a href="#">Register for free</a>
            </div>

            <div className="sidebar_input">
                <label>Email ID / Username</label>
                <input
                    type="text"
                    name="email"
                    placeholder="Enter your active Email ID / Username"
                    value={email}
                    onChange={handleChange}
                    onBlur={handleBlur}
                    className={touched.email && errors.email ? 'error' : ''}
                />
                {touched.email && errors.email && (
                    <span className="error-text">{errors.email}</span>
                )}
            </div>

            <div className="sidebar_input">
                <label>Password</label>
                <div className="sidebarPW">
                    <input
                        type={showPassword ? 'text' : 'password'}
                        name="password"
                        placeholder="Enter your Password"
                        value={password}
                        onChange={handleChange}
                        onBlur={handleBlur}
                        className={touched.password && errors.password ? 'error' : ''}
                    />
                    <button
                        type="button"
                        onClick={() => setShowPassword(!showPassword)}
                    >
                        {showPassword ? 'Hide' : 'Show'}
                    </button>
                </div>
                {touched.password && errors.password && (
                    <span className="error-text">{errors.password}</span>
                )}
                <span><a href="#" className="forgotPassword">Forgot Password</a></span>
            </div>

            {loginStatus && <div className="login-status">{loginStatus}</div>}

            <button type="submit" className="login-btn"><a href="#">Login</a></button>

            <div className="otp-login">
                <a href="#">Use OTP to Login</a>
            </div>

            <div className="divider">
                <span>Or</span>
            </div>

            <button type="button" className="google-btn">
                <img src={images.Google_img} alt="Google logo" />
                <a href="#">Sign in with Google</a>
            </button>
        </form>
       </div>
       </>
    );
}

export default LoginSidebar;
