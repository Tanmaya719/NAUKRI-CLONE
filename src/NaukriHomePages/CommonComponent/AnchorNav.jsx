import React from 'react'

function AnchorNav() {
  return (
    <>
    <ul>
        <li className='dropdown'>
          <a href="#" title='Search Jobs'>Jobs</a>
          
        <div className="dropdowncontainer">
              
            <ul>
              <h4>Popular Categories</h4>
              <li>
                <a href="#">IT jobs</a>
              </li>
              <li>
                <a href="#">Sales jobs</a>
              </li>
              <li>
                <a href="#">Marketing jobs</a>
              </li>
              <li>
                <a href="#">Data Science jobs</a>
              </li>
              <li>
                <a href="#">Hr jobs</a>
              </li>
              <li>
                <a href="#">Enginering jobs</a>
              </li>
            </ul>
        
            <ul>
               <h4>Jobs in demand</h4>

              <li>
                <a href="#">Fresher jobs</a>
              </li>
              <li>
                <a href="#">MNC jobs</a>
              </li>
              <li>
                <a href="#">Remote jobs</a>
              </li>
              <li>
                <a href="#">Work from home jobs</a>
              </li>
              <li>
                <a href="#">Walk-in-jobs</a>
              </li>
              <li>
                <a href="#">Part-time jobs</a>
              </li>
            </ul>
           
          
          
             
            <ul>
              <h4>Jobs by location</h4>
              <li>
                <a href="#">Jobs in Delhi</a>
              </li>
              <li>
                <a href="#">Jobs in Mumbai</a>
              </li>
              <li>
                <a href="#">Jobs in Bangalore</a>
              </li>
              <li>
                <a href="#">Jobs in Hyderabad</a>
              </li>
              <li>
                <a href="#">Jobs in Chennai</a>
              </li>
              <li>
                <a href="#">Jobs in Pune</a>
              </li>
            </ul>
           
          
          
        </div>
        </li>

        <li className='dropdown'>
          <a href="#" title='Explore top companies hiring on Naukri'>Companies</a>

        <div className="dropdowncontainer">
          
              
            <ul>
              <h4>Explore catagories</h4>
              <li>
                <a href="#">Unicorn</a>
              </li>
              <li>
                <a href="#">MNC</a>
              </li>
              <li>
                <a href="#">Startup</a>
              </li>
              <li>
                <a href="#">Product based</a>
              </li>
              <li>
                <a href="#">internet</a>
              </li>
            </ul>
        
          
              
            <ul>
              <h4>Explore collections</h4>
              <li>
                <a href="#">Top companies</a>
              </li>
              <li>
                <a href="#">IT companies</a>
              </li>
              <li>
                <a href="#">Fintech companies</a>
              </li>
              <li>
                <a href="#">Sponsored companies</a>
              </li>
              <li>
                <a href="#">Featured companies</a>
              </li>
              
            </ul>
           
        
          
             
            <ul>
              <h4>Research Companies</h4>
              <li>
                <a href="#">Interview questions</a>
              </li>
              <li>
                <a href="#">Company salaries</a>
              </li>
              <li>
                <a href="#">Company reviews</a>
              </li>
              <li>
                <a href="#">Salary Calculator</a>
              </li>
              
            </ul>
           
          
        </div>
        </li>

        <li className='dropdown'>
        <a href="#" title='Naukri FastForward-Resume Service'>Services</a>
        <div className="dropdowncontainer">
          
             
            <ul>
               <ul>
                <h4>Popular Categories</h4>
              <li>
                <a href="#">Text resume</a>
              </li>
              <li>
                <a href="#">Visual resume</a>
              </li>
              <li>
                <a href="#">resume critique</a>
              </li>
               </ul>

              <ul>
                <h4>Find Jobs</h4>
                <li><a href="#">Jobs4u</a></li>
                <li><a href="#">Priority applicant</a></li>
                <li><a href="#">Contact us</a></li>
              </ul>
            
            </ul>

            <ul>
              <ul>
                <h4>Get recruiter's attention</h4>
                <li><a href="#">Resume display</a></li>
              </ul>
              <ul>
                <h4>Monthly subscriptions</h4>
                <li><a href="#">Resume display</a></li>
              </ul>
            </ul>
            <ul>
               <h4>Free resume resources</h4>
               <li><a href="#">Resume maker</a></li>
               <li><a href="#">Resume quality score </a></li>
               <li><a href="#">Resume samples</a></li>
               <li><a href="#">Job letter samples</a></li>
            </ul>

          
             
            
           
          
           
          
        </div>
        </li>
       </ul>
    </>
  )
}

export default AnchorNav