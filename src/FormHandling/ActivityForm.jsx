import React,{useState} from 'react'

const ActivityForm = () => {
    const [stat,setState] = useState("")

    const changeState = (e) =>{
        setState(e.target.value)
    }
  return (
    <div>
      <form>
        Choose State: <select value={stat} onChange={changeState}>
            <option>Select</option>
            <option>UP</option>
            <option>Bihar</option>
            <option>Punjab</option>
            <option>MP</option>
        </select>
      </form><br/>
      <h2>State: {stat}</h2>
    </div>
  )
}

export default ActivityForm
