import React from 'react'
import { images } from '../../assets/Images/Image'

function App() {
    return (
    <div className="naukriappcontainer">
        <div className="naukricontainer">
            <div>
              <span>
                <span>
                    <h2>10M+ users are on the Naukri app</h2>
                   <p>Get real time job updates & more!</p>
                </span>
                <span>
                    <span>
                      <img src={images.naukri_app_scanner_img} alt="" />
                      <small>Scan to download</small>
                    </span>
                </span>
              </span>
              <span>
                <span>
                  <input type="text" placeholder='Enter mobile number...'/>
                 <button title='Get link'>
                  <a href="#">Get link</a>
                 </button>
                </span>
              </span>
              <span>
                <img src={images.naukri_Playstore_img} alt="" />
                <img src={images.naukri_appstore_img} alt="" />
              </span>
            </div>
            <img src={images.naukri_app_img} alt="" />

        </div>
    </div>
  )
}

export default App