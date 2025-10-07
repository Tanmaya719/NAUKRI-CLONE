import React, { useState } from 'react';
import { GoArrowLeft } from 'react-icons/go';
import { images } from '../../assets/Images/Image';

function RegisterFormResponsive() {
    const [formData, setFormData] = useState({
        fullName: '',
        email: '',
        password: '',
        mobile: '',
    });

    const [errors, setErrors] = useState({});

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value,
        });

        setErrors({
            ...errors,
            [e.target.name]: '',
        });
    };

    const handleBlur = (e) => {
        const { name, value } = e.target;
        let error = '';

        if (value.trim() === '') {
            if (name === 'fullName') error = 'Full name is required';
            if (name === 'email') error = 'Email ID is required';
            if (name === 'password') error = 'Password is required';
            if (name === 'mobile') error = 'Please enter a valid mobile number of 10 digits';
        } else {
            if (name === 'email' && !/^\S+@\S+\.\S+$/.test(value)) {
                error = 'Enter a valid email';
            }
            if (name === 'password' && value.length < 6) {
                error = 'Password must be at least 6 characters';
            }
            if (name === 'mobile' && !/^\d{10}$/.test(value)) {
                error = 'Please enter a valid mobile number of 10 digits';
            }
        }

        setErrors((prev) => ({
            ...prev,
            [name]: error,
        }));
    };


    // ! store data in local storage
    const handleSubmit = (e) => {
        e.preventDefault();

        // Re-validate before storing
        const newErrors = {};

        if (!formData.fullName.trim()) newErrors.fullName = 'Full name is required';
        if (!formData.email.trim()) newErrors.email = 'Email ID is required';
        else if (!/^\S+@\S+\.\S+$/.test(formData.email)) newErrors.email = 'Enter a valid email';

        if (!formData.password.trim()) newErrors.password = 'Password is required';
        else if (formData.password.length < 6) newErrors.password = 'Password must be at least 6 characters';

        if (!formData.mobile.trim()) newErrors.mobile = 'Please enter a valid mobile number of 10 digits';
        else if (!/^\d{10}$/.test(formData.mobile)) newErrors.mobile = 'Please enter a valid mobile number of 10 digits';

        setErrors(newErrors);

        if (Object.keys(newErrors).length === 0) {
            // Store in localStorage
            localStorage.setItem('naukri_user_data', JSON.stringify(formData));
            alert('Form submitted and data saved to localStorage!');
        }
    };


    return (
        <div className="registerformresponsiveContainer">
            <a href="#"><GoArrowLeft /></a>

            <span>
                <h2>Create your Naukri profile</h2>
                <small>Search & apply to jobs from India's No.1 Job Site</small>
            </span>

            <form className='registerFormResponsive' onSubmit={handleSubmit}>
                {/* Full Name */}
                <div className="registerFormResponsive-input">
                    <label>Full name<span>*</span></label>
                    <input
                        type="text"
                        name="fullName"
                        placeholder=" "
                        value={formData.fullName}
                        onChange={handleChange}
                        onBlur={handleBlur}
                        className={errors.fullName ? 'error-input' : ''}
                    />
                    <small className={errors.fullName ? 'error-text' : ''}>
                        {errors.fullName || ''}
                    </small>
                </div>

                {/* Email */}
                <div className="registerFormResponsive-input">
                    <label>Email ID<span>*</span></label>
                    <input
                        type="email"
                        name="email"
                        placeholder=" "
                        value={formData.email}
                        onChange={handleChange}
                        onBlur={handleBlur}
                        className={errors.email ? 'error-input' : ''}
                    />
                    <small className={errors.email ? 'error-text' : ''}>
                        {errors.email || "We'll send relevant jobs and updates to this email"}
                    </small>
                </div>

                {/* Password */}
                <div className="registerFormResponsive-input">
                    <label>Password (Minimum 6 characters)<span>*</span></label>
                    <input
                        type="password"
                        name="password"
                        placeholder=" "
                        value={formData.password}
                        onChange={handleChange}
                        onBlur={handleBlur}
                        className={errors.password ? 'error-input' : ''}
                    />
                    <small className={errors.password ? 'error-text' : ''}>
                        {errors.password || "This helps your account stay protected"}
                    </small>

                </div>

                {/* Mobile */}
                <div className="registerFormResponsive-input">
                    <label>Mobile number<span>*</span></label>
                    <input
                        type="tel"
                        name="mobile"
                        placeholder=" "
                        value={formData.mobile}
                        onChange={handleChange}
                        onBlur={handleBlur}
                        className={errors.mobile ? 'error-input' : ''}
                    />
                    <small className={errors.mobile ? 'error-text' : ''}>
                        {errors.mobile || "Recruiters will contact you on this number"}
                    </small>

                </div>

                {/* Checkbox */}
                <div className="registerFormResponsive-checkbox">
                    <input type="checkbox" id="promos" />
                    <label htmlFor="promos">
                        Send me updates & promotions via email, SMS and
                        <span className="whatsapp">
                            <img src={images.whatsapp_img} alt="" /> WhatsApp
                        </span>
                    </label>
                </div>

                <p className="registerFormResponsive-terms">
                    By clicking Register, you agree to the
                    <a href="#"> Terms and Conditions</a> &
                    <a href="#"> Privacy Policy</a> of Naukri.com
                </p>

                <button type="submit" className="registerFormResponsive-btn">
                    <a href="#">Register</a>
                </button>

                <div className="registerFormResponsive-divider"><span>Or</span></div>

                <button type="button" className="registerFormResponsive-google-btn">
                    <img src={images.Google_img} alt="Google logo" />
                   <a href="#"> Sign up with Google</a>
                </button>
            </form>
        </div>
    );
}

export default RegisterFormResponsive;
