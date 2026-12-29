import React from 'react'
import Title from '../components/Title'
import { assets } from '../assets/assets'

const Contact = () => {
  return (
    <main className='pt-10 pb-10'>
      <div className='text-center mb-8 sm:mb-10'>
        <Title text1='CONTACT' text2='US' />
      </div>

      <section className='flex flex-col sm:flex-row items-center gap-8 sm:gap-12 max-w-5xl mx-auto'>
        <img
          src={assets.contact_img}
          alt='Our store'
          className='w-full sm:w-1/2 max-h-[420px] object-cover'
        />

        <div className='w-full sm:w-1/2 text-gray-600'>
          <h1 className='text-xl sm:text-2xl font-medium text-gray-800 mb-6'>Our Store</h1>

          <div className='space-y-5 text-sm leading-6'>
            <div>
              <h2 className='text-xs uppercase tracking-wider text-gray-400 mb-1'>Address</h2>
              <p>Store address to be added</p>
            </div>
            <div>
              <h2 className='text-xs uppercase tracking-wider text-gray-400 mb-1'>Tel</h2>
              <a className='hover:text-black' href='tel:+12124567890'>+1-212-456-7890</a>
            </div>
            <div>
              <h2 className='text-xs uppercase tracking-wider text-gray-400 mb-1'>Email</h2>
              <a className='hover:text-black' href='mailto:contact@foreveryou.com'>contact@foreveryou.com</a>
            </div>
          </div>
        </div>
      </section>
    </main>
  )
}

export default Contact