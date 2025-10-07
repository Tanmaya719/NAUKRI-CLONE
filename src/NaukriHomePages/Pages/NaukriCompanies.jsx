import React from 'react'
import { images } from '../../assets/Images/Image'

function NaukriCompanies() {
  return (
    <>
    <div className="companycontainer">
        <div className="company1">
            <span>
                <img src={images.naukri_companies_img1} alt="" />
                <p>Remote</p>
                <img src={images.naukri_companies_arrow_img} alt="" />
            </span>
            <span>
                <img src= {images.naukri_companies_img2} alt="" />
                <p>MNC</p>
                <img src= {images.naukri_companies_arrow_img}alt="" />
            </span>
            <span>
                <img src= {images.naukri_companies_img3} alt="" />
                <p>Software &..</p>
                <img src= {images.naukri_companies_arrow_img}alt="" />
            </span>
            <span>
                <img src= {images.naukri_companies_img4} alt="" />
                <p>Project Mg...</p>
                <img src= {images.naukri_companies_arrow_img}alt="" />
            </span>
            <span>
                <img src= {images.naukri_companies_img5} alt="" />
                <p>HR</p>
                <img src= {images.naukri_companies_arrow_img}alt="" />
            </span>
            <span>
                <img src= {images.naukri_companies_img6} alt="" />
                <p>Fresher</p>
                <img src= {images.naukri_companies_arrow_img}alt="" />
            </span>
        </div>
        
        <div className="company2">
             <span>
                <img src= {images.naukri_companies_img7} alt="" />
                <p>Supply Ch..</p>
                <img src= {images.naukri_companies_arrow_img}alt="" />
            </span>
            <span>
                <img src= {images.naukri_companies_img8} alt="" />
                <p>Sales</p>
                <img src= {images.naukri_companies_arrow_img}alt="" />
            </span>
            <span>
                <img src= {images.naukri_companies_img9} alt="" />
                <p>Analytics</p>
                <img src= {images.naukri_companies_arrow_img}alt="" />
            </span>
            <span>
                <img src= {images.naukri_companies_img10} alt="" />
                <p>Data Scien...</p>
                <img src= {images.naukri_companies_arrow_img}alt="" />
            </span>
            <span>
                <img src= {images.naukri_companies_img11} alt="" />
                <p>Fortune 500</p>
                <img src= {images.naukri_companies_arrow_img}alt="" />
            </span>
        </div>
    </div>
    </>
  )
}

export default NaukriCompanies