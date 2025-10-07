import React from 'react'
import { FaAngleRight } from 'react-icons/fa'
import { images } from '../../assets/Images/Image'

function NaukriPremiumService() {
  return (
        <div className="premiumservice">
          <div className="premiumservicebox">
                <img src={images.naukri_premium_service_img} alt="" />
         <div>
             <span>
                <h3>Accelerate your job search with premium services</h3>
                <p>Lorem ipsum dolor sit amet consectetur, adipisicing elit. Ab libero fuga temporibus suscipit  Perferendis.</p>
             </span>
             <span>
               <button>
                <a href="#">Resume Writting </a>
                <FaAngleRight /> 
                </button>
               <button>
                <a href="#">Priority applicant</a>
                <FaAngleRight />
                </button>
               <button> 
                <a href="#">Resume display</a>
                <FaAngleRight />
               </button>
             </span>
         </div>
         <span>
           <button type='submit'>
            <a href="#">Learn more</a>
           </button>
           <small>include paid service</small>
         </span>
    
          </div>
        </div>
  )
}

export default NaukriPremiumService