
import React, { useState } from 'react'

const ControlledComponent1 = () => {

  // const [fname, setfname] = useState('')
  // const [lname, setlname] = useState('')
  // const [review, setReview] = useState('')

  const [myData, setmyData] = useState({
    fname:'',
    lname:'',
    review:''
  });

  const changeData = (e) => {
    const {name, value} = e.target;
    setmyData((myData) => ({...myData, 
      [name] : value,
    }));
  };

  // const changeFirstName = (e) => {
  //   setfname(e.target.value)
  // }
  // const changeLastName = (e) => {
  //   setlname(e.target.value)
  // }
  // const changeReview = (e) => {
  //   setReview(e.target.value)
  // }

  const handelSubmit = (e) => {
    
    alert(`${myData.fname} ${myData.lname} and review : ${myData.review}`)
    e.preventDefault();
  }
    return (
      <div>
        <form onSubmit={handelSubmit}>
          First Name: <input type="text" name="fname" className="border-2 border-solid border-black"
          value = {myData.fname} onChange={changeData}/>
          <br />
          Last Name: <input type="text" name="lname" className="border-2 border-solid border-black"
          value = {myData.lname} onChange={changeData}/>
          <br />
          Enter Review: <textarea  name="review" className="border-2 border-solid border-black"
          value = {myData.review} onChange={changeData}></textarea>
          <br/>
          <br />
          {/* Select State : <select >
            <option>Bihar</option>
            <option>Punjab</option>
            <option>Up</option>
            <option>Rejasthan</option>
          </select> */}
          <br />
          <button>Submit Form</button>
          <h2>Firstname: {myData.fname}</h2>
          <h2>Lastname: {myData.lname}</h2>
          <h2>Review: {myData.review}</h2>
        </form>
      </div>
    )
}

export default ControlledComponent1