import React from 'react'
import RegisterCard from './RegisterCard'
import RegisterForm from './RegisterForm'
import RegisterFormResponsive from '../CommonComponent/RegisterFormResponsive'
import RegisterNavBar from '../CommonComponent/RegisterNavBar'

function RegisterPage() {
  return (
    <>
    <RegisterNavBar/>
    <div className="registerContainer">
        <RegisterCard/>
        <RegisterForm/>
    </div>

    {/* ! responsive */}
     <RegisterFormResponsive/>
    </>
  )
}

export default RegisterPage