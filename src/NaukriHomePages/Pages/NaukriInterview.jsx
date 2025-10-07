import React from 'react'
import { FaAngleRight } from 'react-icons/fa'
import { images } from '../../assets/Images/Image'

function NaukriInterview() {
  return (
    <div className="interviewcontainer">
      <div className="interviewbox">
       <span>
          <img src={images.naukri_interview_img1} alt="" />
          <h2>Prepare your next interview</h2>
       </span>

      <div class="interviewjobcontainer">
         <h3>Interview Questions By Company</h3>
         <div className="companybox">
           <div class="interview">
            <img src={images.naukri_interview_img2} alt="" />
            <span>
                <h4>Cognizant</h4>
                <small>1.6k+ Interviews</small>
            </span>
            <span><FaAngleRight /></span>
            
           </div>
          <div class="interview">
            <img src={images.naukri_interview_img3} alt="" />

            <span>
                <h4>Byjus</h4>
                <small>816 Interviews</small>
            </span>
            <span><FaAngleRight /></span>
           
          </div>

          <div class="interview">
            <img src={images.naukri_interview_img4} alt="" />
            <span>
                <h4>TCS</h4>
                <small>2.5K+ Interviews</small>
            </span>
            <span><FaAngleRight /></span>
          </div>

          <div class="interview">
            <img src={images.naukri_interview_img5} alt="" />
            <span>
                <h4>Accenture</h4>
                <small>2k+ Interviews</small>
            </span>
            <span><FaAngleRight /></span>
          </div>

          <div class="interview">
            <img src={images.naukri_interview_img6} alt="" />
            <span>
                <h4>Amazon</h4>
                <small>1.7K+ Interviews</small>
            </span>
            <span><FaAngleRight /></span>
          </div>

          <div class="interview">
            <img src={images.naukri_interview_img7} alt="" />
            <span>
                <h4>Flipkart</h4>
                <small>488 Interviews</small>
            </span>
            <span><FaAngleRight /></span>
          </div>
         

         </div>
         <span className="anchor">
            <a href="#">View all companies </a>
            <span><FaAngleRight /></span>
         </span>
         
       </div>

       <div className="interviewquestionscontainer">
        <h3>Interview questions by role</h3>
        <div className="questionbox">
          <ul>
            <li>Software Engineer <span>(7.2k+ questions)</span></li>
            <span></span>
            <li>Business Analyst <span>(2.8k+ questions)</span></li>
            <span></span>
            <li>Consultant <span>(2.4k+ questions)</span></li>
            <span></span>
            <li>Financial Analyst <span>(894 questions)</span></li>
            <span></span>
            <li>Sales & Marketing <span>(991 questions)</span></li>
            <span></span>
            <li>Quality Engineer <span>(7.2k+ questions)</span></li>
          </ul>
          
        </div>
        <span>
            <a href="#">View all roles </a>
            <span><FaAngleRight /></span>
         </span>
       </div>

     </div>
   </div>
  )
}

export default NaukriInterview