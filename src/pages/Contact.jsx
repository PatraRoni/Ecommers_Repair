import React from 'react'
import Title from '../components/Title'
import { assets } from '../assets/assets'
import NewsletterBox from '../components/NewsletterBox'

const Contact = () => {
  return (
    <div>

      <div className='text-center text-2xl pt-10 border-t'>
        <Title text1={'CONTACT'} text2={'US'} />
      </div>

      <div className='my-10 flex flex-col justify-center md:flex-row gap-10 mb-28'>
        <img className='w-full md:max-w-[480px]' src={assets.contact_img} alt="" />
        <div className='flex flex-col justify-center items-start gap-6'>
          <p className=' font-semibold text-xl text-gray-600'>Our Store</p>
          <p className=' text-gray-500'>Ramnagar <br />  Tarakeswar Hooghly Pin-712410</p>
          <p className=' text-gray-500'>Tel:9831764962 / 9883114813 <br /> Email: globalinfocomworld@gmail.com</p>
          <p className=' font-semibold text-xl text-gray-600'>Contact us </p>
          <p className=' text-gray-500'>At 8.00 am to 9.00 am</p>
          </div>
      </div>
    </div>
  )
}

export default Contact
