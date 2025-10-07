import React from 'react'
import HomeTxt from './HomeTxt'
import NaukriCompanies from './NaukriCompanies'
import NaukriHiringCompanies from './NaukriHiringCompanies'
import Campus from './Campus'
import NaukriJobProfile from './NaukriJobProfile'
import NaukriJobRole from './NaukriJobRole'
import NaukriInterview from './NaukriInterview'
import NaukriPremiumService from './NaukriPremiumService'
import App from './App'

function HeroSection() {
  return (
    <>
    <HomeTxt/>
    <NaukriCompanies/>
    <NaukriHiringCompanies/>
    <Campus/>
    <NaukriJobProfile/>
    <NaukriJobRole/>
    <NaukriInterview/>
    <NaukriPremiumService/>
    <App/>
    </>

  )
}

export default HeroSection