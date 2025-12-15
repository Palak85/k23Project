import React, { useCallback, useState } from 'react'
import ChildTheme from './ChildTheme'

const ParentTheme = () => {
    const [count, setCount] = useState(0)

    const [theme, setTheme] = useState('light')

    const ChangeCount = useCallback(() => {
        setCount(pre => pre + 1);
    },[])

    console.log("Parent component rendered")
  return (
    <div>
      <h1>Count: {count}</h1>    
      <ChildTheme countfunc = {ChangeCount} />
      <h1>Theme : {theme}</h1>
        <button onClick={ChangeTheme}>Change Theme</button>
    </div>
  )
}

export default ParentTheme
