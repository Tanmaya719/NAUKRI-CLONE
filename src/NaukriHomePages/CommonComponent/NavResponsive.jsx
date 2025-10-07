import React, { useEffect, useRef, useState } from 'react'
import { CiLock, CiMail, CiSearch } from 'react-icons/ci'
import { GiHamburgerMenu } from 'react-icons/gi'
import { MdOutlineFileDownload } from 'react-icons/md'
import { FaChevronDown, FaChevronUp, FaRegUser } from 'react-icons/fa'
import { BsSuitcaseLg } from 'react-icons/bs'
import { PiBuildings } from 'react-icons/pi'
import { LiaHandPointRight } from 'react-icons/lia'
import { AiOutlineBars } from 'react-icons/ai'
import { IoIosInformationCircleOutline } from 'react-icons/io'
import { LuMessageCircle, LuSquareArrowOutUpRight } from 'react-icons/lu'
import { BiLogoGooglePlusCircle } from 'react-icons/bi'
import { images } from '../../assets/Images/Image'


function NavResponsive() {
  const [isOpen, setIsOpen] = useState(false);
  const sidebarRef = useRef(null);

  // !sidebar popup option start
  const[openMenu, setOpenMenu]=useState(null)
  const[openSubMenu, setOpenSubMenu]=useState(null)


  const handleOpenMenu=(menu)=>{
    setOpenMenu(openMenu===menu ? null: menu)
    setOpenSubMenu(null)
  }

  const handleOpenSubMenu=(subMenu)=>{
    setOpenSubMenu(openSubMenu===subMenu ? null : subMenu)
  }
// !
const[openCompanyMenu, setOpenCompanyMenu]=useState(null)
const[openCompanySubMenu, setOpenCompanySubMenu]=useState(null)


  const handleOpenCompanyMenu=(menu)=>{
    setOpenCompanyMenu(openCompanyMenu===menu ? null: menu)
    setOpenCompanySubMenu(null)
  }

  const handleOpenCompanySubMenu=(subMenu)=>{
    setOpenCompanySubMenu(openCompanySubMenu===subMenu ? null : subMenu)
  }

  // !
  const[openNaukriMenu,setOpenNaukriMenu]=useState(null)
  const handleOpenNaukriMenu=(menu)=>{
    setOpenNaukriMenu(openNaukriMenu===menu ? null:menu)
  }

  // !sidebar popup option end



  const toggleSidebar = () => {
    setIsOpen(!isOpen);
  };

  const handleClickOutside = (event) => {
    if (sidebarRef.current && !sidebarRef.current.contains(event.target)) {
      setIsOpen(false);
    }
  };

  useEffect(() => {
    if (isOpen) {
      document.addEventListener('mousedown', handleClickOutside);
    } else {
      document.removeEventListener('mousedown', handleClickOutside);
    }

    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [isOpen]);
 

  
  return (
    <>
    <div className="mobile_menu">
      <span className='hum_menu'
       onClick={toggleSidebar}>
        <GiHamburgerMenu />
      </span>
      <div className="mobnavicon">
        <span>
           <span>
            <CiSearch />
           </span>

          <input type="text" placeholder='search job here......'/>
        </span>
       
      </div>

        <div ref={sidebarRef}
        className={`mobilesidebar ${isOpen ? 'open' : ''}`}>
          <img src={images.naukri_img} alt="" />
          <div className="mobilesidebartxt">
            <div className="icontxt">
              <MdOutlineFileDownload />
              <p>Download the App</p>
            </div>
             <div className="icontxt">
              <CiLock />
              <p>Login</p>
            </div>
             <div className="icontxt">
             <FaRegUser />
              <p>Register</p>
            </div>
             <div className="icontxt">
             <CiSearch />
              <p>Search jobs</p>
            </div>

            <div className="jobtxt">
              <div 
              className='icons'
              onClick={()=>handleOpenMenu('joboptions')}
              >
                <span>
                <BsSuitcaseLg />
                <p>jobs</p>
              </span>
              <b>{openMenu==='joboptions' ?<FaChevronUp />:<FaChevronDown />}</b>
              </div>
               {openMenu=== 'joboptions' && (

              <div className="joboptions">
                 <div className="jobcatagory">
                  <span 
                  className='icons'
                   onClick={()=>handleOpenSubMenu('popular')}
                  >
                    <p>Popular catagories</p>
                    <b>{openSubMenu==='popular' ?<FaChevronUp />:<FaChevronDown />}</b>
                  </span>
                  <span className="popularoptions">
                   {openSubMenu === 'popular'&&(
                     <ul>
                      <li><a href="#">IT jobs</a></li>
                      <li> <a href="#">Sales jobs</a></li>
                      <li><a href="#">Marketing jobs</a></li>
                      <li><a href="#">Data Science jobs</a></li>
                      <li><a href="#">HR jobs</a></li>
                      <li><a href="#">Engineering jobs</a></li>
                    </ul>
                   )}
                  </span>
                </div>

                <div className="jobcatagory">
                  <span 
                  className='icons'
                   onClick={()=>handleOpenSubMenu('demand')}
                  >
                    <p>Jobs in demand</p>
                    <b>{openSubMenu==='demand' ?<FaChevronUp />:<FaChevronDown />}</b>
                  </span>
                  <span className="demandoptions">
                   {openSubMenu === 'demand'&&(
                     <ul>
                      <li><a href="#">Freshers jobs</a></li>
                      <li> <a href="#">MNC jobs</a></li>
                      <li><a href="#">Work from home jobs</a></li>
                      <li><a href="#"> Walk-in jobs</a></li>
                      <li><a href="#">Part-time jobs</a></li>
                    </ul>
                   )}
                  </span>
                </div>

                <div className="jobcatagory">
                  <span 
                  className='icons'
                  onClick={()=>handleOpenSubMenu('location')}
                  >
                    <p>Jobs by location</p>
                    <b>{openSubMenu==='location' ?<FaChevronUp />:<FaChevronDown />}</b>
                  </span>
                  <span className="options">
                    {openSubMenu==='location' &&(
                      <ul>
                      <li><a href="#">Jobs in Delhi</a></li>
                      <li> <a href="#">Jobs in Mumbai</a></li>
                      <li><a href="#">Jobs in Bangalore</a></li>
                      <li><a href="#">Jobs in Hyderabad</a></li>
                      <li><a href="#">Jobs in Chennai</a></li>
                      <li><a href="#">Jobs in Pune</a></li>
                    </ul>
                    )}
                 
                  </span>
                </div>
              </div>

                )}
            </div>

            
            <div className="jobtxt">
              <div 
              className='icons'
              onClick={()=>handleOpenCompanyMenu('joboptions')}
              >
                <span>
                <PiBuildings />
                <p>Companies</p>
              </span>
              <b>{openCompanyMenu==='joboptions' ?<FaChevronUp />:<FaChevronDown />}</b>
              </div>
               {openCompanyMenu=== 'joboptions' && (

              <div className="joboptions">
                 <div className="jobcatagory">
                  <span 
                  className='icons'
                   onClick={()=>handleOpenCompanySubMenu('excatagory')}
                  >
                    <p>Explore catagories</p>
                    <b>{openCompanySubMenu==='excatagory' ?<FaChevronUp />:<FaChevronDown />}</b>
                  </span>
                  <span className="popularoptions">
                   {openCompanySubMenu === 'excatagory'&&(
                     <ul>
                      <li><a href="#">Unicorn</a></li>
                      <li> <a href="#">MNC</a></li>
                      <li><a href="#">Startup</a></li>
                      <li><a href="#">Product based</a></li>
                      <li><a href="#">Internet</a></li>
                    </ul>
                   )}
                  </span>
                </div>

                <div className="jobcatagory">
                  <span 
                  className='icons'
                   onClick={()=>handleOpenCompanySubMenu('excollections')}
                  >
                    <p>Explore collections</p>
                    <b>{openCompanySubMenu==='excollections' ?<FaChevronUp />:<FaChevronDown />}</b>
                  </span>
                  <span className="demandoptions">
                   {openCompanySubMenu === 'excollections'&&(
                     <ul>
                      <li><a href="#">Top Companies</a></li>
                      <li> <a href="#">IT Companies</a></li>
                      <li><a href="#">Fintech Companies</a></li>
                    </ul>
                   )}
                  </span>
                </div>

                <div className="jobcatagory">
                  <span 
                  className='icons'
                  onClick={()=>handleOpenCompanySubMenu('research')}
                  >
                    <p>Research Companies</p>
                    <b>{openCompanySubMenu==='research' ?<FaChevronUp />:<FaChevronDown />}</b>
                  </span>
                  <span className="options">
                    {openCompanySubMenu==='research' &&(
                      <ul>
                      <li><a href="#">InterView Questions</a></li>
                      <li> <a href="#">Company salaries</a></li>
                      <li><a href="#">Company reviews</a></li>
                      <li><a href="#">Salary Calculator</a></li>
                    </ul>
                    )}
                 
                  </span>
                </div>
              </div>

                )}
            </div>

             <div className="icontxt">
              <LiaHandPointRight />
              <p>Paid JobSeeker service</p>
            </div>


            <div className="naukriservice">
              <div 
               onClick={()=>handleOpenNaukriMenu('nservice')}
              >
                <span>
                   <BiLogoGooglePlusCircle />
                   <p>Naukri 360 service</p>
                </span>
                <b>{openNaukriMenu==='nservice' ?<FaChevronUp />:<FaChevronDown />}</b>
              </div>
              <div>
                 {openNaukriMenu==='nservice' &&(
                   <ul>
                    <li><a href="#">Power Profile</a></li>
                    <li><a href="#">Resume Maker</a></li>
                    <li><a href="#">Mock Interview Questions</a></li>
                    <li><a href="#">Resume Writting Service</a></li>
                    <li><a href="#">Code 360</a></li>
                  </ul>
                 )}

              </div>
             
            </div>
             <div className="icontxt">
              <LuMessageCircle />
              <p>chat for help</p>
            </div>
             <div className="icontxt">
              <AiOutlineBars />
              <p>Naukri blog</p>
            </div>
             <div className="icontxt">
             <CiMail />

              <p>Feedback and rate</p>
            </div>
             <div className="icontxt">
              <LuSquareArrowOutUpRight />
              <p>For employers</p>
            </div>
             <div className="icontxt">
              <IoIosInformationCircleOutline />
              <p>About us</p>
            </div>
            
          </div>
        </div>
      
    </div>

    </>
  )
}

export default NavResponsive