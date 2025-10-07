import React from 'react'
import { images } from '../../assets/Images/Image'

function NaukriJobProfile() {
    return (
    <>
    <div className="jobprofilecontainer">
        <div className="jobprofile">
                <p>Make the most out of Naukri creating your <b>Job profile for free!</b></p>
            <span>
                <button>Register now</button>
                <img src={images.naukri_job_profile_img} alt="" /> 
            </span>
            
        </div>
    </div>
    </>
  )
 
}

export default NaukriJobProfile