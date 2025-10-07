import React, { useState } from 'react';
import { images } from '../../assets/Images/Image';
import { RiDeleteBin5Line } from 'react-icons/ri';
import Footer from '../CommonComponent/Footer';
import RegisterFormFooter from '../CommonComponent/RegisterFormFooter';

const citySuggestions = [
    'Bhubaneswar', 'Kolkata', 'New Delhi', 'Bengaluru', 'Mumbai',
    'Pune', 'Chennai', 'Hyderabad', 'Gurugram', 'Noida', 'Ahmedabad'
];

const RegisterForm = () => {
    const [workStatus, setWorkStatus] = useState('');
    const [currentCity, setCurrentCity] = useState('');
    const [citySelected, setCitySelected] = useState(false);
    const [outsideIndia, setOutsideIndia] = useState(false);
    const [cityError, setCityError] = useState('');
    const [resumeName, setResumeName] = useState('');
    const [resumeFile, setResumeFile] = useState(null);
    const [allowUpdates, setAllowUpdates] = useState(false);

    // !input validation 

    const [formData, setFormData] = useState({
        name: '', email: '', password: '', mobile: ''
    });

    const [errors, setErrors] = useState({});
    const [touched, setTouched] = useState({});
    // !resume file change or delete
    const handleFileChange = (e) => {
        const file = e.target.files[0];
        if (file && file.size <= 2 * 1024 * 1024) { // 2 MB check
            setResumeFile(file);
            setResumeName(file.name);
        } else {
            alert("File size should not exceed 2MB");
        }
    };

    const handleFileDelete = () => {
        setResumeFile(null);
        setResumeName("");
        document.getElementById('resumeUpload').value = ""; // reset input
    };
    // !
    const handleBlur = (field) => {
        setTouched(prev => ({ ...prev, [field]: true }));
        validateField(field, formData[field]);
    };

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
        if (touched[name]) validateField(name, value);
    };

    const validateField = (field, value) => {
        let msg = '';
        if (!value.trim()) msg = `${field[0].toUpperCase() + field.slice(1)} is required`;
        else {
            if (field === 'email') {
                const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
                if (!emailRegex.test(value)) msg = 'Please enter a valid email address';
            }
            if (field === 'password' && value.length < 6) msg = 'Password must be at least 6 characters';
            if (field === 'mobile') {
                const mobileRegex = /^[6-9]\d{9}$/;
                if (!mobileRegex.test(value)) msg = 'Please enter a valid 10-digit mobile number';
            }
        }
        setErrors(prev => ({ ...prev, [field]: msg }));
    };







    // !store local storage

    const handleSubmit = (e) => {
        e.preventDefault();
        const fields = ['name', 'email', 'password', 'mobile'];
        fields.forEach(field => {
            validateField(field, formData[field]);
            setTouched(prev => ({ ...prev, [field]: true }));
        });

        if (fields.some(field => !formData[field].trim() || errors[field])) return;
        if (workStatus === 'fresher' && !currentCity.trim()) {
            setCityError('Please mention your current city');
            return;
        }
        if (workStatus === '') {
            alert('Please select your work status.');
            return;
        }

        const newEntry = {
            ...formData,
            workStatus,
            ...(workStatus === 'experienced' ? { resume: resumeName || 'Not uploaded' } : { currentCity: outsideIndia ? 'Outside India' : currentCity }),
            updates: allowUpdates,
            timestamp: new Date().toISOString()
        };

        let existingEntries = [];
        try {
            const stored = localStorage.getItem('naukri_user_data');
            const parsed = JSON.parse(stored);
            if (Array.isArray(parsed)) {
                existingEntries = parsed;
            }
        } catch (error) {
            existingEntries = [];
        }

        const updatedEntries = [...existingEntries, newEntry];
        localStorage.setItem('naukri_user_data', JSON.stringify(updatedEntries));

        alert('Form submitted and saved to localStorage!');

        // Reset all form state
        setFormData({ name: '', email: '', password: '', mobile: '' });
        setErrors({});
        setTouched({});
        setWorkStatus('');
        setResumeName('');
        setCurrentCity('');
        setCitySelected(false);
        setOutsideIndia(false);
        setCityError('');
        setAllowUpdates(false);
    };

    return (
        <div className='registerForm'>
            <div className="form-container">
                <form className="form-box" onSubmit={handleSubmit}>
                    <span className="subtitle">
                        <h3>Create your Naukri profile</h3>
                        <p>Search & apply to jobs from India's No.1 Job Site</p>
                    </span>
                    <span>
                        <h4>Full name<small>*</small></h4>
                        <input type="text" name='name' placeholder="What is your name?" value={formData.name} onChange={handleChange} onBlur={() => handleBlur('name')} className={errors.name ? 'error' : ''} required />
                        {errors.name && <small className="error-text">{errors.name}</small>}
                    </span>
                    <span>
                        <h4>Email ID<small>*</small></h4>
                        <input type="email" name="email" placeholder="Tell us your Email ID" value={formData.email} onChange={handleChange} onBlur={() => handleBlur('email')} className={errors.email ? 'error' : ''} required />
                        <small className={errors.email ? 'error-text' : 'info-text'}>{errors.email || 'We will send relevant jobs and updates to this Email'}</small>
                    </span>
                    <span>
                        <h4>Password<small>*</small></h4>
                        <input type="password" name="password" placeholder="(Minimum 6 characters)" value={formData.password} onChange={handleChange} onBlur={() => handleBlur('password')} className={errors.password ? 'error' : ''} required />
                        <small className={errors.password ? 'error-text' : 'info-text'}>{errors.password || 'This helps your account stay protected'}</small>
                    </span>
                    <span>
                        <h4>Mobile Number<small>*</small></h4>
                        <div className={`registerMobileNo ${errors.mobile ? 'error' : ''}`}>
                            <p>+91</p>
                            <input type="tel" name="mobile" placeholder="Enter your mobile number" value={formData.mobile} onChange={handleChange} onBlur={() => handleBlur('mobile')} required />
                        </div>
                        <small className={errors.mobile ? 'error-text' : 'info-text'}>{errors.mobile || 'Recruiters will contact you on this number'}</small>
                    </span>

                    <div className="workstatus">
                        <h4>Work Status<small>*</small></h4>
                        <div className="work-options">
                            <div className={`option ${workStatus === 'experienced' ? 'active' : ''}`} onClick={() => { setWorkStatus('experienced'); setCurrentCity(''); setCitySelected(false); setOutsideIndia(false); }}>
                                <div>
                                    <span>I'm experienced</span>
                                    <small>I have work experience (excluding internships)</small>
                                </div>
                                <img src={images.naukri_register_workStatus_img1} alt="experienced" />
                            </div>
                            <div className={`option ${workStatus === 'fresher' ? 'active' : ''}`} onClick={() => { setWorkStatus('fresher'); setCurrentCity(''); setCitySelected(false); setOutsideIndia(false); }}>
                                <div>
                                    <span>I'm a fresher</span>
                                    <small>I am a student / Haven't worked after graduation</small>
                                </div>
                                <img src={images.naukri_register_workStatus_img2} alt="fresher" />
                            </div>
                        </div>
                        {/* experience part */}
                        {workStatus === 'experienced' && (
                            <div className="resume-upload">
                                <h4>Resume</h4>
                                <div className="resume-btn-row">
                                    <input
                                        type="file"
                                        id="resumeUpload"
                                        accept=".pdf,.doc,.docx,.rtf"
                                        style={{ display: 'none' }}
                                        onChange={handleFileChange}
                                    />

                                    {!resumeFile ? (
                                        <>
                                            <button
                                                type="button"
                                                className="upload-btn"
                                                onClick={() => document.getElementById('resumeUpload').click()}
                                            >
                                                Upload Resume
                                            </button>
                                            <span className="resume-file-types">
                                                DOC, DOCx, PDF, RTF | Max: 2 MB
                                            </span>
                                        </>
                                    ) : (
                                        <div className="resume-file-container">
                                            <div className="resume-file-box">
                                                <div className="resume-file-info">
                                                    <span className="file-icon">📎</span>
                                                    <span className="file-name-text">{resumeFile.name}</span>
                                                </div>
                                                <span
                                                    className="replace-btn"
                                                    onClick={() => document.getElementById('resumeUpload').click()}
                                                >
                                                    Replace
                                                </span>
                                            </div>

                                            <div className="delete-icon" onClick={handleFileDelete}>
                                                <RiDeleteBin5Line />

                                            </div>
                                        </div>
                                    )}
                                </div>

                                {/* File meta shown below resume-btn-row */}
                                {resumeFile ? (
                                    <div className="file-meta">
                                        <small>
                                            Size: {(resumeFile.size / 1024).toFixed(0)} KB | Last Updated:{" "}
                                            {new Date().toLocaleDateString("en-GB", {
                                                day: "numeric",
                                                month: "short",
                                                year: "numeric",
                                            })}
                                        </small>
                                    </div>
                                ) : (
                                    <small className="resume-hint">
                                        Recruiters prefer candidates who have a resume on their profile
                                    </small>
                                )}
                            </div>
                        )}



                        {/* fresher part */}

                        {workStatus === 'fresher' && (
                            <div className="current-city-container">
                                <span>
                                    <h4>Current city<small>*</small></h4>
                                    {!citySelected && (
                                        <div className="checkbox-wrapper">
                                            <label>
                                                <input type="checkbox" checked={outsideIndia} onChange={() => { setOutsideIndia(!outsideIndia); setCurrentCity(''); setCitySelected(false); }} /> Outside India
                                            </label>
                                        </div>
                                    )}
                                </span>

                                {citySelected ? (
                                    <div className="city-tag">{currentCity}<span onClick={() => { setCurrentCity(''); setCitySelected(false); }}>×</span></div>
                                ) : (
                                    <>
                                        <input type="text" placeholder="Mention the city you live in" value={currentCity} onChange={(e) => setCurrentCity(e.target.value)} onBlur={() => { if (!currentCity.trim()) setCityError('Please mention your current city'); else setCityError(''); }} className={`city-input ${cityError ? 'error' : ''}`} />
                                        {cityError && <div className="city-error">{cityError}</div>}
                                        <div className="city-suggestions">
                                            {citySuggestions.map((city) => (
                                                <span key={city} onClick={() => { setCurrentCity(city); setCitySelected(true); setCityError(''); setOutsideIndia(false); }} className="city-pill">{city}</span>
                                            ))}
                                        </div>
                                    </>
                                )}
                                <small className="city-hint">This helps recruiters know your location preferences</small>
                            </div>
                        )}
                    </div>

                    <div className="checkbox">
                        <input type="checkbox" id="updates" checked={allowUpdates} onChange={() => setAllowUpdates(prev => !prev)} />
                        <label htmlFor="updates">
                            Send me important updates & promotions via SMS, email, and <small><img src={images.whatsapp_img} alt="" height={15} /></small> WhatsApp
                        </label>
                    </div>

                    <p className="terms">
                        By clicking Register, you agree to the <a href="#">Terms and Conditions</a> & <a href="#">Privacy Policy</a> of Naukri.com
                    </p>

                    <button type="submit" className="register-btn">
                        <a href="#">Register now</a>
                    </button>
                </form>

                <div className="google-login-wrapper">
                    <div className="vertical-divider">
                        <span className="or-text">Or</span>
                    </div>
                    <div className="google-box">
                        <p className="continue-text">Continue with</p>
                        <button className="google-btn">
                            <img src={images.Google_img} alt="Google" />
                            <a href="#">Google</a>
                        </button>
                    </div>
                </div>
            </div>

            <RegisterFormFooter/>
        </div>
    );
};

export default RegisterForm;
