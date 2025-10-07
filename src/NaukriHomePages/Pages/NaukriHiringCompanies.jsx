import React, { useEffect, useRef, useState } from 'react'
import { FaAngleLeft } from 'react-icons/fa';
import { FaAngleRight } from 'react-icons/fa';
import { images } from '../../assets/Images/Image';

function NaukriHiringCompanies() {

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
    <div className="hiringcontainer">


        {showRight&&(
        <button  
        className="scrollicon_right"
        onClick={()=>scroll('right')}
        ><FaAngleRight /></button>
        )}

        {showLeft&&(
          <button  
          className="scrollicon_left"
          onClick={()=>scroll('left')}
          ><FaAngleLeft /></button>
        )}

       
            
         
           
        <h1>Top companies hiring now</h1>
        <div className='mobile_txt'>
            <span>
                <h3>Top companies hiring now</h3>
                <p>Hiring for software Devlopment</p>
            </span>
            <a href="#">View all</a>
        </div>
        <div className="hiring" ref={scrollRef}>
           
            
            <div className="hiringcompany">
                <span>
                    <p>MNC</p>
                    <img src={images.naukri_hiring_rightarrow_common_img} alt="" />
                </span>
                <small>2.1k are actively hiring</small>
                <span>
                    <img src={images.naukri_mnc_img1} alt="" />
                    <img src={images.naukri_mnc_img2} alt="" />
                    <img src={images.naukri_mnc_img3} alt="" />
                    <img src={images.naukri_mnc_img4} alt="" />
                </span>
            </div>

            <div className="hiringcompany">
                <span>
                    <p>Product</p>
                    <img src={images.naukri_hiring_rightarrow_common_img} alt="" />
                </span>
                <small>1.2k are actively hiring</small>
                <span>
                    <img src={images.naukri_product_img1} alt="" />
                    <img src={images.naukri_product_img2} alt="" />
                    <img src={images.naukri_product_img3} alt="" />
                    <img src={images.naukri_product_img4} alt="" />
                </span>
            </div>

            <div className="hiringcompany">
                <span>
                    <p>Hospitality</p>
                    <img src={images.naukri_hiring_rightarrow_common_img} alt="" />
                </span>
                <small>385 are actively hiring</small>
                <span>
                   <img src={images.naukri_hospitality_img1} alt="" />
                   <img src={images.naukri_hospitality_img2} alt="" />
                   <img src={images.naukri_hospitality_img3} alt="" />
                   <img src={images.naukri_hospitality_img4} alt="" />
                </span>
            </div>
            <div className="hiringcompany">
                <span>
                    <p>Fintech</p>
                    <img src={images.naukri_hiring_rightarrow_common_img} alt="" />
                </span>
                <small>4.1K are actively hiring</small>
                <span>
                    <img src={images.naukri_fintech_img_1} alt="" />
                    <img src={images.naukri_fintech_img_2} alt="" />
                    <img src={images.naukri_fintech_img_3} alt="" />
                    <img src={images.naukri_fintech_img_4} alt="" />

                </span>
            </div>
            <div className="hiringcompany">
                <span>
                    <p>FMCG & Retail</p>
                    <img src={images.naukri_hiring_rightarrow_common_img} alt="" />
                </span>
                <small>2.1k are actively hiring</small>
                <span>
                    <img src={images.naukri_fmcg_img1} alt="" />
                    <img src={images.naukri_fmcg_img2} alt="" />
                    <img src={images.naukri_fmcg_img3} alt="" />
                    <img src={images.naukri_fmcg_img4} alt="" />
                </span>
            </div>
            <div className="hiringcompany">
                <span>
                    <p>Startups</p>
                    <img src={images.naukri_hiring_rightarrow_common_img} alt="" />
                </span>
                <small>644 are actively hiring</small>
                <span>
                    <img src={images.naukri_startups_img1} alt="" />
                    <img src={images.naukri_startups_img2} alt="" />
                    <img src={images.naukri_startups_img3} alt="" />
                    <img src={images.naukri_startups_img4} alt="" />

                </span>
            </div>
            <div className="hiringcompany">
                <span>
                    <p>Edtech</p>
                    <img src={images.naukri_hiring_rightarrow_common_img} alt="" />
                </span>
                <small>856 are actively hiring</small>
                <span>
                   <img src={images.naukri_edtech_img1} alt="" />
                   <img src={images.naukri_edtech_img2} alt="" />
                   <img src={images.naukri_edtech_img3} alt="" />
                   <img src={images.naukri_edtech_img4} alt="" />

                </span>
            </div>
            <div className="hiringcompany">
                <span>
                    <p>Internet</p>
                    <img src={images.naukri_hiring_rightarrow_common_img} alt="" />
                   
                </span>
                <small>430 are actively hiring</small>
                <span>
                   <img src={images.naukri_internet_img1} alt="" />
                   <img src={images.naukri_internet_img2} alt="" />
                   <img src={images.naukri_internet_img3} alt="" />
                   <img src={images.naukri_internet_img4} alt="" />
                </span>
            </div>
            <div className="hiringcompany">
                <span>
                    <p>Unicorns</p>
                    <img src={images.naukri_hiring_rightarrow_common_img} alt="" />
                </span>
                <small>470 are actively hiring</small>
                <span>
                    <img src={images.naukri_unicorns_img1} alt="" />
                    <img src={images.naukri_unicorns_img2} alt="" />
                    <img src={images.naukri_unicorns_img3} alt="" />
                    <img src={images.naukri_unicorns_img4} alt="" />

                </span>
            </div>
            <div className="hiringcompany">
                <span>
                    <p>Manufacturing</p>
                    <img src={images.naukri_hiring_rightarrow_common_img} alt="" />
                </span>
                <small>320 are actively hiring</small>
                <span>
                   <img src={images.naukri_edtech_img1} alt="" />
                   <img src={images.naukri_edtech_img2} alt="" />
                   <img src={images.naukri_edtech_img3} alt="" />
                   <img src={images.naukri_edtech_img4} alt="" />

                </span>
            </div>
            <div className="hiringcompany">
                <span>
                    <p>Fortune 500</p>
                    <img src={images.naukri_hiring_rightarrow_common_img} alt="" />
                   
                </span>
                <small>980 are actively hiring</small>
                <span>
                   <img src={images.naukri_internet_img1} alt="" />
                   <img src={images.naukri_internet_img2} alt="" />
                   <img src={images.naukri_internet_img3} alt="" />
                   <img src={images.naukri_internet_img4} alt="" />
                </span>
            </div>
            <div className="hiringcompany">
                <span>
                    <p>B2C</p>
                    <img src={images.naukri_hiring_rightarrow_common_img} alt="" />
                </span>
                <small>1.5k are actively hiring</small>
                <span>
                    <img src={images.naukri_unicorns_img1} alt="" />
                    <img src={images.naukri_unicorns_img2} alt="" />
                    <img src={images.naukri_unicorns_img3} alt="" />
                    <img src={images.naukri_unicorns_img4} alt="" />

                </span>
            </div>
            

        </div>
    </div>



    </>
  )
 
}

export default NaukriHiringCompanies