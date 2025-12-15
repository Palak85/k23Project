import React, { useCallback, useState } from 'react'
import ChildComp from './ChildComp';

const ParentComp = () => {
    const [count, setCount] = useState(0);
    
    const incre = useCallback(() => {
        setCount(pre => pre + 1)
    },[])

    const decre = useCallback(() => {
        setCount(pre => pre - 1)
    },[]) 

    // const incre = () => { //withouþ usecallback
    //     setCount(pre => pre + 1)
    // }

    // const decre = () => {
    //     setCount(pre => pre - 1)
    // }
    console.log("Parent component rendered")
  return (
    <div>
      <h1>Count : {count}</h1>
        <ChildComp increment = {incre}  decrement = {decre}/>

      {/* <button>Increment</button>
      <button>Decrement</button> */}
    </div>
  )
}

export default ParentComp
