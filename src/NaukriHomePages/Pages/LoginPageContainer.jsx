import React from 'react'
import LoginPageNavBar from '../CommonComponent/LoginPageNavBar'
import LoginPage from './LoginPage'
import LoginPageResponsive from '../CommonComponent/LoginPageResponsive'

function LoginPageContainer() {
  return (
    <>
      <LoginPageNavBar/>
      <LoginPage/>
      <LoginPageResponsive/>
    </>
  )
}

export default LoginPageContainer