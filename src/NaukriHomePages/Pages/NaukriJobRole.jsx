import React, { useEffect, useRef, useState } from 'react'
import { FaAngleLeft, FaAngleRight } from 'react-icons/fa'
import { images } from '../../assets/Images/Image'

function NaukriJobRole() {
   const scrollRef = useRef(null);
    const [showLeft, setShowLeft] = useState(false);
    const [showRight, setShowRight] = useState(true);
  
    const scroll = (direction) => {
      const { current } = scrollRef;
      const scrollAmount = current.offsetWidth;
  
      if (direction === 'left') {
        current.scrollBy({ left: -scrollAmount, behavior: 'smooth' });
      } else {
        current.scrollBy({ left: scrollAmount, behavior: 'smooth' });
      }
    };
  
    const checkScroll = () => {
      const { current } = scrollRef;
      if (!current) return;
  
      const { scrollLeft, scrollWidth, offsetWidth } = current;
      setShowLeft(scrollLeft > 0);
      setShowRight(scrollLeft + offsetWidth < scrollWidth - 1);
    };
  
    useEffect(() => {
      const current = scrollRef.current;
      if (current) {
        current.addEventListener('scroll', checkScroll);
        checkScroll(); 
      }
  
      return () => {
        if (current) {
          current.removeEventListener('scroll', checkScroll);
        }
      };
    }, []);
  return (
    <>
    <div className="jobrulecontainer">
      <div className="jobrulebox">
        {showRight&&(
          <button 
          className="jobrolescroll_right"
          onClick={()=>scroll('right')}
          >
           <FaAngleRight />
          </button>

        )}
        {showLeft&&(
          <button 
          className="jobrolescroll_left"
          onClick={()=>scroll('left')}
          >
           <FaAngleLeft />
          </button>

        )}
       <span>
          <img src={images.naukri_jobrule_img} alt="" />
          <h1>Discover jobs across papular roles</h1>
          <small>Lorem ipsum dolor sit amet consectetur adipisicing elit.</small>
       </span>

        <div class="jobcontainer">
          
          <div className="jobsubcontainer" ref={scrollRef}>
            <div className="jobbox">
           <div class="jobs">
            <h3>Full Stack Developer</h3>
            <span>
              <p>19.3K+ Jobs</p>
              <b><FaAngleRight /></b>
            </span> 
           </div>
          <div class="jobs">
            <h3>Mobile / App Developer</h3>
             <span>
              <p>3.1K+ Jobs</p>
              <b><FaAngleRight /></b>
            </span> 
          </div>
          <div class="jobs">
            <h3>Front End Developer</h3>
             <span>
              <p>5K+ Jobs</p>
              <b><FaAngleRight /></b>
            </span> 
          </div>  
          <div class="jobs">
            <h3>DevOps Engineer</h3>
            <span>
              <p>3.2K+ Jobs</p>
              <b><FaAngleRight /></b>
            </span> 
          </div>
          <div class="jobs">
            <h3>Engineering Manager</h3>
            <span>
              <p>1.6K+ Jobs</p>
              <b><FaAngleRight /></b>
            </span> 
          </div>
          <div class="jobs">
            <h3>Technical Lead</h3>
            <span>
              <p>11K+ Jobs</p>
              <b><FaAngleRight /></b>
            </span>   
          </div>
         </div>

         
         <div className="jobbox">
           <div class="jobs">
            <h3>Big Data Engineer</h3>
            <span>
              <p>19.3K+ Jobs</p>
              <b><FaAngleRight /></b>
            </span> 
           </div>
          <div class="jobs">
            <h3>ERP Developer</h3>
             <span>
              <p>3.1K+ Jobs</p>
              <b><FaAngleRight /></b>
            </span> 
          </div>
          <div class="jobs">
            <h3>ETL Developer</h3>
             <span>
              <p>5K+ Jobs</p>
              <b><FaAngleRight /></b>
            </span> 
          </div>  
          <div class="jobs">
            <h3>MIS Manager</h3>
            <span>
              <p>3.2K+ Jobs</p>
              <b><FaAngleRight /></b>
            </span> 
          </div>
          <div class="jobs">
            <h3>Database Analyst</h3>
            <span>
              <p>1.6K+ Jobs</p>
              <b><FaAngleRight /></b>
            </span> 
          </div>
          <div class="jobs">
            <h3>Atumation Developer</h3>
            <span>
              <p>11K+ Jobs</p>
              <b><FaAngleRight /></b>
            </span>   
          </div>
         </div>
          </div>
         
         
         <div className="jobdots">
          <span>.</span>
          <span>.</span>
         </div>
           
       </div>
     </div>
   </div>

   {/* Responsive part */}


   <div className="mobilejobrulescontainer">
    <div className="mobilejobrules">
      <h2>Jobs by role</h2>
      <div className="mobilejobbox">
          <button>Full Stack Devloper (78K+)</button>
          <button> Embeded System Engineer (680)</button>
          <button> Database Analyst (772)</button>
          <button> MIS Manager(74)</button>
          <button> Mobile/App Devloper(3.1K+)</button>
          <button> Devops Engineer(3.1K+)</button>
          <button> ETL Devloper (357)</button>
          <button> Animation Devloper(578)</button>
          <button>Backend Developer (22.6+)</button>
          <button>ERP Developer (1.7+)</button>
          <button> Big Data Engineer(224)</button>
          <button> Automation Test Engineer(3K+)</button>
          
      </div>
      

    </div>
   </div>

   
    </>
  )
}

export default NaukriJobRole