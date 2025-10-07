import React, { useState } from 'react'
import { CiSearch } from 'react-icons/ci';
import { FaChevronDown } from "react-icons/fa";
import { FaChevronUp } from "react-icons/fa";
import { images } from '../../assets/Images/Image';
function HomeTxt() {
    
    const[isOpen, setIsOpen]=useState("false")
    const[selected,setSelected]=useState("")
// !responsive part
  
// !end rp

    const handleSelect=(option)=>{
        setSelected(option)
        setIsOpen(false)
    }
    

    let option=[
       "Fresher(less than 1 year)",
       "1 year",
       "2 year",
       "3 year",
       "4 year",
       "5 year",
    ]


  return (
    <>
     <div className='dreamjobcontainer'>
        <span>
            <h1>Find your dream job now</h1>
            <p>5 lakh+ jobs for you to explore</p>
        </span>
    
      
      <div className="dreamjobsearchbar">
        <span>
            <span>
               <CiSearch />
            </span>
            <input type="text" placeholder="Enter skills / designations / companies" />
        </span>
        
       
        <span></span>
       
        <div className="select_container">
          <div 
          className='selectbox'>
            <input 
            type="text"  
            placeholder='Select Experince'
             value={selected}
            />
            <span
             onClick={()=>setIsOpen(!isOpen)}
            >{isOpen ? <FaChevronDown /> :<FaChevronUp />}
            </span>
          </div>
          {!isOpen &&(
            <ul className="dropdownoption">
                {option.map((options,index)=>(

                   <li key={index} onClick={()=>handleSelect(options)}>{options}</li>           
                ))}
          </ul>

          )}
          
        </div>


        <span></span>

        <span>
            <input type="text" placeholder="Enter location" />
            <button type='submit'>
              <a href="#">Search</a>
            </button>
        </span>

      </div>

      <img src={images.naukri_home_page_img} alt="" />
    </div>

    {/* Responsive home */}

    <div className="mobile_home">
      <div className="top_home">
        <img src={images.naukri_img} alt="" />
         <span>
            <h2>Find your dream job now</h2>
            <p>5 lakh+ jobs for you to explore</p>
        </span>
      </div>
      <div className="bottom_home">
        <img src={images.naukri_resposive_home_img} alt="" />
        
        <div className="mobilehome_btn">
          <span>
            <button>
              <a href="/loginResponsive">Login</a>
            </button>
            <button>
              <a href="/registerResponsive">Register</a>
            </button>
          </span>
          <button>
            <a href="#">Download app</a>
          </button>
        </div>
      
      </div>
    </div>

    </>

  )
  
}

export default HomeTxt