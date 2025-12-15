import React,{useState} from 'react'

const FormValidation = () => {
    const [myData, setmyData] = useState({
        fname:'',
        lname:''
    });

    const[err, setErr] = useState({
        fnameerror : "",
        lnameerror : ""
    })

    const changeData = (e) => {
    const {name, value} = e.target;
    setmyData((myData) => ({...myData, 
      [name] : value
    }));
  };

  const handleSubmit = (e) => {    
    let fnameerror = " ";
    let lnameerror = " ";

    if(!myData.fname){
        fnameerror = "First name feild is required"
    }
    if(!myData.lname){
        lnameerror = "Last name feild is required"
    }
    setErr({
        fnameerror,
        lnameerror
    });

    if(!fnameerror && !lnameerror){
        alert(`${myData.fname} ${myData.lname}`);
    }
    e.preventDefault();
  }

  return (
    <div>
      <form onSubmit={handleSubmit}>
          First Name: <input type="text" name="fname" className="border-2 border-solid border-black"
          value = {myData.fname} onChange={changeData}/>
          <br />
          <span style = {{color:"red"}}>{err.fnameerror}</span> <br />
          Last Name: <input type="text" name="lname" className="border-2 border-solid border-black"
          value = {myData.lname} onChange={changeData}/> <br />
          <span style={{color: "red"}}>{err.lnameerror}</span> <br />
       <button type="submit" >Submit Form</button>
       </form>
    </div>
  )
}

export default FormValidation
