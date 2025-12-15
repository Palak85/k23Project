// password with show password and hide password

import React, {useState, useEffect} from 'react'

const Activity4 = () => {
    const [Pass, setPass] = useState("abc243")
    const [show, setshow] = useState(false)

    const showPass=() => {
        setshow(true)
    }

    const hidePass=() => {
        setshow(false)
    }
  return (
    <div>
      <h1>Password : {show ? Pass : "*****"}</h1>
      <button onClick={showPass}>Show password</button>
      <button onClick={hidePass}>Hide password</button>
    </div>
  )
}

export default Activity4
