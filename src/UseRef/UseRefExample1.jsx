import React, { useEffect, useRef } from 'react'
// import './Tailwindcss.css'

const UseRefExample1 = () => {
    const Myref = useRef('');
    useEffect (() => {
        Myref.current.focus(); //currennt is predefined
    },[]);
  return (
    <div>
      <input type='text'  ref={Myref} className='outline-0 border-2 border-solid border-amber-400'/>
    </div>
  )
}

export default UseRefExample1
