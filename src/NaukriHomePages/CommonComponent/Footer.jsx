import React, { useState } from 'react'

import { images } from '../../assets/Images/Image'
import { FaFacebookSquare, FaInstagramSquare, FaLinkedin, FaMinus, FaPlus } from 'react-icons/fa'
import { FaSquareXTwitter } from 'react-icons/fa6'

function Footer() {

  const [openSection, setOpenSection] = useState(null);
  const toggleSection = (section) => {
    setOpenSection(openSection === section ? null : section)
  }
  return (
    <>
      <div className='footercontainer'>
        <footer>
          <div className="footer_top">
            <div className="footer_logo">
              <span>
                <img src={images.naukri_img} alt="Naukri Logo" />
              </span>
              <div className="social">
                <p>Connect with us</p>
                <div className="icons">
                  <FaFacebookSquare />
                  <FaInstagramSquare />
                  <FaSquareXTwitter />
                  <FaLinkedin />
                </div>
              </div>
            </div>

            <div className="footerlinks">
              <ul>
                <li><a href="#">About us</a></li>
                <li><a href="#">Careers</a></li>
                <li><a href="#">Employer home</a></li>
                <li><a href="#">Sitemap</a></li>
                <li><a href="#">Credits</a></li>
              </ul>
              <ul>
                <li><a href="#">Help center</a></li>
                <li><a href="#">Summons/Notices</a></li>
                <li><a href="#">Grievances</a></li>
                <li><a href="#">Report issue</a></li>
              </ul>

              <ul>
                <li><a href="#">Privacy policy</a></li>
                <li><a href="#">Terms & conditions</a></li>
                <li><a href="#">Fraud alert</a></li>
                <li><a href="#">Trust & safety</a></li>
              </ul>

            </div>

            <div className="footer_app">
              <span>
                <h4>Apply on the go</h4>
                <small>Get real-time job updates on our App</small>
              </span>

              <div className="store_btn">
                <a href='/'>
                  <img src={images.naukri_Playstore_img} alt="Google Play" />
                </a>
                <a href="/">
                  <img src={images.naukri_appstore_img} alt="App Store" />
                </a>
              </div>
            </div>
          </div>

          <span></span>


          <div className="footer-bottom">
            <div className="footer-info">
              <img src={images.naukri_footer_info} alt="" />
              <small>Lorem ipsum dolor sit amet consectetur, adipisicing laboriosam.</small>
            </div>

            <div className="footer-busines">
              <span>Our businesses</span>
              <span className="imgscroll">
                <img src={images.naukri_footer_scroll_1} alt="NaukriGulf" />
                <img src={images.naukri_footer_scroll_2} alt="Shiksha" />
                <img src={images.naukri_footer_scroll_3} alt="IIMJobs" />
                <img src={images.naukri_footer_scroll_1} alt="NaukriGulf" />
                <img src={images.naukri_footer_scroll_2} alt="Shiksha" />
                <img src={images.naukri_footer_scroll_3} alt="IIMJobs" />
                <img src={images.naukri_footer_scroll_1} alt="NaukriGulf" />
                <img src={images.naukri_footer_scroll_2} alt="Shiksha" />
                <img src={images.naukri_footer_scroll_3} alt="IIMJobs" />
                <img src={images.naukri_footer_scroll_1} alt="NaukriGulf" />
                <img src={images.naukri_footer_scroll_2} alt="Shiksha" />
                <img src={images.naukri_footer_scroll_3} alt="IIMJobs" />
                <img src={images.naukri_footer_scroll_1} alt="NaukriGulf" />
                <img src={images.naukri_footer_scroll_2} alt="Shiksha" />
                <img src={images.naukri_footer_scroll_3} alt="IIMJobs" />
              </span>
            </div>
          </div>
        </footer>
      </div>


      {/* Responsive part of footer */}

      <div className="mobile_footer_container">
        <div className="mobile_footer">
          <div className="mobile_top_footer">
            <div className="mobileconnect">
              <p>Connect with us</p>
              <span>
                <a href="#"><FaFacebookSquare /></a>
                <a href="#"><FaInstagramSquare /></a>
                <a href="#"> <FaSquareXTwitter /></a>
                <a href="#"> <FaLinkedin /></a>
              </span>
            </div>

            <div className="mobilefooterlinks">
              <div className="mobilefooterlinkbox">
                <div
                  className="mobilecompanylinks"
                  onClick={() => toggleSection('company')}
                >
                  <h3>Company</h3>
                  <b>{openSection === 'company' ? <FaMinus /> : <FaPlus />}</b>
                </div>
                  {openSection === 'company' && (
                    <ul>
                      <li>About</li>
                      <li>Careers</li>
                      <li>Employer home</li>
                    </ul>
                  )}

              </div>


              <div className="mobilefooterlinkbox">
                <div
                  className="mobilecompanylinks"
                  onClick={() => toggleSection('help')}
                >
                  <h3>Help</h3>
                  <b>{openSection === 'help' ? <FaMinus /> : <FaPlus />}</b>
                 
                </div>
                 {openSection === 'help' && (
                    <ul>
                      <li>Help Center</li>
                      <li>Summons/Notice</li>
                      <li>Report issue</li>
                    </ul>
                  )}


              </div>


              <div className="mobilefooterlinkbox">
                <div
                  className="mobilecompanylinks"
                  onClick={() => toggleSection('legal')}
                >
                  <h3>Legal</h3>
                  <b>{openSection === 'legal' ? <FaMinus /> : <FaPlus />}</b>
                </div>
                  {openSection === 'legal' && (
                    <ul>
                      <li>Privacy Policy</li>
                      <li>Terms and conditions</li>
                      <li>Fraud alert</li>
                    </ul>
                  )}

              </div>

            </div>
          </div>
          
          {/* ! mobile footer */}

          <div className="mobile_bottom_footer">
            <div className="mobile_websites">
              <ul>
                <li>Naukrigulf</li>
                <li>99acors</li>
                <li>Jeevansathi</li>
                <li>Job hai</li>
              </ul>
              <ul>
                <li>Shiksha</li>
                <li>Doselect</li>
                <li>iimjobs</li>
              </ul>
              <ul>
                <li>Naikri FastForward</li>
              </ul>
            </div>
            <span>
              <p>Lorem ipsum dolor sit  consectetur  tanmaya.</p>
              <p>Lorem ipsum dolor sit amet litu!</p>
            </span>
          </div>
          {/* ! laptop websites */}
          <div className="tablet_bottom_footer">
            <div className="tablet_websites">
              <ul>
                <li>Naukrigulf</li>
                <li>99acors</li>
                <li>Jeevansathi</li>
                <li>Job hai</li>
                <li>Shiksha</li>
                <li>Doselect</li>
                <li>iimjobs</li>
                <li>Naikri FastForward</li>
              </ul>
            </div>
            <span>
              <p>Lorem ipsum dolor sit  consectetur  tanmaya.</p>
              <p>Lorem ipsum dolor sit amet litu!</p>
            </span>
          </div>
        </div>

      </div>


    </>

  )
}

export default Footer