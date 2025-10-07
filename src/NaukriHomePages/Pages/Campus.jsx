import React from 'react'
import { FaAngleRight } from "react-icons/fa6";
import { images } from '../../assets/Images/Image';


function Campus() {
  return (
    <>
    <div className="campuscontainer">
      <div className="campusbox">
        <img src={images.naukri_campus_img1} alt="" />

     <div>
         <span>
            <h3>Introducing a career platform for college students & fresh grads</h3>
            <p>Lorem ipsum dolor sit amet consectetur, adipisicing elit. Ab libero fuga temporibus iusto corporis suscipit  Perferendis.</p>
         </span>
         <span>
           <button>
            <a href="#">Expert speak</a> 
            <FaAngleRight />
           </button>
           <button>
            <a href="#">contest </a>
            <FaAngleRight />
            </button>
           <button>
            <a href="#">NCAT</a>
            <FaAngleRight /> 
           </button>
           <button>
            <a href="#">Pathfinder</a>
             <FaAngleRight /> 
           </button>
           <button>
            <a href="#">Jobs & Internships</a> 
            <FaAngleRight /> 
            
          </button>
         </span>
     </div>
     <span>
       <button type='submit'>
        <a href="#">Explore now</a>
       </button>
     </span>

      </div>
    </div>

    {/* responsive part */}

    <div className="mobile_campus">
      <span>
        <span>
          <img src={images.naukri_campus_img2} alt="" />
        </span>
      
        <span>
          <h4>Introducing a career platform for college students & fresh grads</h4>
          <small>Lorem ipsum dolor sit amet consectetur adipisicing elit. Vero, harum!</small>
        
        </span>
        <button>
          <a href="#">Explore now</a>
        </button>
      </span>
    </div>


    
    </>
  )
}

export default Campus