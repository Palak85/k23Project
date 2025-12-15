import React, { useState } from 'react'
import axios from 'axios'
import '../tailwindcss.css'
const ActivityHttpRequestAxios = () => {
    const[users, setUsers] = useState([]);
    const [resMessage, setresMessage] = useState("");
    const [errorMessage, seterrorMessage] = useState("");

    const fetchData = () => {
        axios.get("https://jsonplaceholder.typicode.com/users")
        .then(res => setUsers(res.data))
        .catch(err => console.log(err))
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
      
      <table className='border-2'>
  <thead>
    <tr>
      <th>ID</th>
      <th>Name</th>
      <th>Email</th>
      <th>Action</th>
    </tr>
  </thead>
  <tbody>
    {users.map(item => (
      <tr key={item.id}>
        <td>{item.id}</td>
        <td>{item.name}</td>
        <td>{item.email}</td>
        <td> <button onClick={deleteData}>Delete Data</button> </td>
      </tr>
    ))}
  </tbody>
</table>
    </div>
  )
}

export default ActivityHttpRequestAxios
