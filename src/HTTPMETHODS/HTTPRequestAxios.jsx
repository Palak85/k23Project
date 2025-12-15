import React, { useState } from 'react'
import axios from 'axios'
import '../tailwindcss.css'
const HTTPRequestAxios = () => {
    const[users, setUsers] = useState([]);
    // const [singleUser, setSingleUser] = useState(null);
    const [resMessage, setresMessage] = useState("");
    const [errorMessage, seterrorMessage] = useState("");

    const fetchData = () => {
        axios.get("https://jsonplaceholder.typicode.com/users")
        .then(res => setUsers(res.data))
        .catch(err => console.log(err))
    }
    // const fetchSingleData = () => {
    //     axios.get("https://jsonplaceholder.typicode.com/users/3")
    //     .then(res => setSingleUser(res.data))
    //     .catch(err => console.log(err))
    // }

    const postData = () => {
        const myData = {
            name : "Aman",
            username : "Aman54",
            email : "aman234@gmail.com"
        }
        axios.post("https://jsonplaceholder.typicode.com/users")
        .then(res =>{
            console.log(res.data);
            setresMessage("User created successfully");
            seterrorMessage("");
        })
        .catch((err) => {
            console.log(err)
            seterrorMessage("User not created successfully");
            setresMessage("")
        })
    }

    const putData = () => {
        const myData = {
            name : "Aman",
            username : "Aman54",
            email : "aman234@gmail.com"
        }
        axios.put("https://jsonplaceholder.typicode.com/users/1",myData)
        .then(res =>{
            console.log(res.data);
            setresMessage("User updated successfully");
            seterrorMessage("");
        })
        .catch((err) => {
            console.log(err)
            seterrorMessage("User not updated successfully");
            setresMessage("")
        })
    }
    const deleteData = () => {
        axios.delete("https://jsonplaceholder.typicode.com/users/8")
        .then(res =>{
            console.log(res.data);
            setresMessage("User Deleted successfully");
            seterrorMessage("");
        })
        .catch((err) => {
            console.log(err)
            seterrorMessage("User not Deleted successfully");
            setresMessage("")
        })
    }
  return (
    <div>
      <button onClick={fetchData}>Fetch Data</button>
      {/* <button onClick={fetchSingleData}>Fetch Single Data</button> */}
      <button onClick={postData}>Post Data</button>
      <button onClick={putData}>Put Data</button>
      <button onClick={deleteData}>Delete Data</button>
      <p className='text-green-600'>{resMessage}</p>
      <p className='text-red-500'>{errorMessage}</p>
      <ul>
        {
        users.map(item => (
            <li key={item.id}>
            <strong>ID:</strong> {item.id}<br />
            <strong>Name:</strong> {item.name}<br />
            <strong>Username:</strong> {item.username}<br />
          </li>
        ))}
      </ul>

    {/* {singleUser && (
    <div>
    <strong>ID:</strong> {singleUser.id}<br />
    <strong>Name:</strong> {singleUser.name}<br />
    <strong>Username:</strong> {singleUser.username}<br />
    </div>
    )} */}

    </div>
  )
}

export default HTTPRequestAxios
