
import React, { useState} from 'react'

const WithoutUseContext = () => {
    const [subject, setSubject] = useState("React")
    // var subject = 'React'

  return (
    <div>
      <h2>This is First Component and passing the subject to prop to component</h2>
      <ComponentA subject = {subject}/>
    </div>
  )
}

const ComponentA = ({subject}) => {
    return(
        <div>
            <h2>This is component A and receiveing the prop from first component</h2>
            <ComponentB subject = {subject}/>
        </div>
    )
}

const ComponentB = ({subject}) => {
    return(
        <div>
            <h2>This is component B and receiving the prop from component A</h2>
            <h2>I am studying the subject : {subject}</h2>
        </div>
    )
}

export default WithoutUseContext;
