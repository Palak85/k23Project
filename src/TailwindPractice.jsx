import React from 'react'
import './tailwindcss.css'

const TailwindPractice = () => {
  return (
    <div className='bg-white p-4 rounded-lg shadow-md h-80 w-110 place-content-center'>
      <img 
        className='border-solid border-4 border-blue-600 rounded-full h-20 w-20 mx-auto' 
        src='https://images.unsplash.com/photo-1557296387-5358ad7997bb?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8ZmFjZSUyMHdvbWFufGVufDB8fDB8fHww&auto=format&fit=crop&q=60&w=800' 
        alt='face' 
      />
      <p className='mt-2 text-gray-600'>"Tailwind css made designing so simple! I could create responsive layouts without writing a single css file."</p>  
      <br></br>
      <h2 className='text-gray-600 font-bold'>-Ankita Sharma</h2>
      <p className='text-gray-600'>Frontend Developer</p>
    </div>
  )
}

export default TailwindPractice

