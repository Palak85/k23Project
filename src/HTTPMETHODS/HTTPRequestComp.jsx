//jsonplaceholder.typicode.com  => is website to get fake API
//dummyjson.com => website to get fake API
//get method is being implemmented no need to write
import React, { useState, useEffect } from 'react'

const HTTPRequestComp = () => {
    const [posts, setposts] = useState([]);

    useEffect(() => { 
    fetch('https://jsonplaceholder.typicode.com/posts') // fetching data from link and fetching data can take time
    .then(res => res.json()) //converting json string from the link to json. json is one method (.json will convert it into javascript form) //we can use .json in place of parse while fetching data
    .then(data => {
        console.log(data);
        setposts(data); // data added in post 
    })
    },[])
    //useEffect is used here so that component only render once because when we use useState it will make component re-render, here setposts in line 14 making component to re-render again and again 
  return (
    <div>
      <ul>
        {
            posts.map((item) => {
                return(
                    <li key={item.id}>
                        ID : {item.id} <br />
                        Title : {item.title} <br />
                        User id : {item.userId} <br />
                    </li>
                )
            })
        }
      </ul>
    </div>
  )
}

export default HTTPRequestComp
