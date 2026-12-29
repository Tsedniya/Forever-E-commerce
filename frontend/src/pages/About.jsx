import React from 'react'
import Title from '../components/Title'
import NewsLetterBox from '../components/NewsLetterBox'
import { assets } from '../assets/assets'

const About = () => {
  return (
    <main className='pt-10 pb-10'>
      <div className='text-center mb-8 sm:mb-10'>
        <Title text1='ABOUT' text2='US' />
      </div>

      <section className='flex flex-col sm:flex-row items-center gap-8 sm:gap-12 max-w-5xl mx-auto'>
        <img
          src={assets.about_img}
          alt='A look into the Forever store'
          className='w-full sm:w-1/2 max-h-[480px] object-cover'
        />

        <div className='w-full sm:w-1/2 text-gray-600 text-sm leading-7'>
          <div>
            <h1 className='text-xl sm:text-2xl font-medium text-gray-800 mb-4'>Our Story</h1>
            <p>
              Forever is built around a simple idea: finding pieces you love should feel effortless.
              We bring together a thoughtful selection of everyday styles, making it easier to find
              something that feels right for you.
            </p>
          </div>

          <div className='mt-8'>
            <h2 className='text-xl sm:text-2xl font-medium text-gray-800 mb-4'>Our Mission</h2>
            <p>
              Our mission is to make shopping enjoyable through carefully selected products,
              straightforward service, and a welcoming experience from browsing to delivery.
              We’re always working to help you shop with confidence and find your new favorites.
            </p>
          </div>
        </div>
      </section>

      <section className='max-w-5xl mx-auto mt-16 sm:mt-20'>
        <div className='text-center mb-8 sm:mb-10'>
          <Title text1='WHY' text2='CHOOSE US' />
        </div>

        <div className='grid grid-cols-1 sm:grid-cols-3'>
          <article className='border border-gray-200 p-7 sm:p-8 text-gray-600'>
            <h2 className='text-sm font-semibold text-gray-800 uppercase tracking-wide mb-4'>
              Thoughtful Quality
            </h2>
            <p className='text-sm leading-6'>
              We carefully select products with comfort, style, and everyday use in mind, so you can shop with confidence.
            </p>
          </article>

          <article className='border border-gray-200 sm:border-l-0 p-7 sm:p-8 text-gray-600'>
            <h2 className='text-sm font-semibold text-gray-800 uppercase tracking-wide mb-4'>
              Easy Shopping
            </h2>
            <p className='text-sm leading-6'>
              Browse our collections and find your favorites with a simple, convenient shopping experience.
            </p>
          </article>

          <article className='border border-gray-200 sm:border-l-0 p-7 sm:p-8 text-gray-600'>
            <h2 className='text-sm font-semibold text-gray-800 uppercase tracking-wide mb-4'>
              Here to Help
            </h2>
            <p className='text-sm leading-6'>
              Our team is ready to help with questions and support you throughout your shopping journey.
            </p>
          </article>
        </div>
      </section>

      <div className='mt-16 sm:mt-20'>
        <NewsLetterBox />
      </div>
    </main>
  )
}

export default About