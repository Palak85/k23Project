// //jsonplaceholder.typicode.com  => is website to get fake API
// //dummyjson.com => website to get fake API
// //get method is being implemmented no need to write
// import React, { useState, useEffect } from 'react'

// const HTTPRequestComp1 = () => {
//     const [posts, setposts] = useState([]);

//     // useEffect(() => { 
//     // fetch('https://dummyjson.com/users') // fetching data from link and fetching data can take time
//     // .then(res => res.json()) //converting json string from the link to json. json is one method (.json will convert it into javascript form) //we can use .json in place of parse while fetching data
//     // .then(data => {
//     //     console.log(data.users);
//     //     setposts(data.users); // data added in post 
//     // })
//     // },[])
//     // //useEffect is used here so that component only render once because when we use useState it will make component re-render, here setposts in line 14 making component to re-render again and again 

//     // function fetchData() {
//     //     console.log(posts)
//     // }

//     const fetchData = () => {
//     fetch('https://dummyjson.com/users') // fetching data from link and fetching data can take time
//     .then(res => res.json()) //converting json string from the link to json. json is one method (.json will convert it into javascript form) //we can use .json in place of parse while fetching data
//     .then(data => {
//         console.log(data.users);
//         setposts(data.users); // data added in post 
//     })
//     }
    
//   return (
//     <div>
//         <h2>Fetching data</h2>
//         <button onClick = {fetchData}>Fetch data</button>
//         <ul>
//         {
//             posts.map((item) => {
//                     <li key={item.id}>
//                         ID : {item.id} <br />
//                         FirstName : {item.firstName} <br />
//                         LastName : {item.lastName} <br />
//                     </li>
//             })
//         }
//       </ul>

//     </div>
//   )
// }

// export default HTTPRequestComp1




//jsonplaceholder.typicode.com  => is website to get fake API
//dummyjson.com => website to get fake API
//get method is being implemmented no need to write

// import React, { useState, useEffect } from 'react'

// const HTTPRequestComp1 = () => {
//     const [posts, setposts] = useState([]);
//     const [resMessage, setresMessage] =useState('')
//     const [errMessage, seterrMessage] = useState(' ')
//     const fetchData = () => {
//     fetch('https://dummyjson.com/users') 
//     .then(res => res.json()) 
//     .then(data => {
//         console.log(data.users);
//         setposts(data.users); 
//     })
//     }
//     const postData = () => {
//         const newData = {
//             userId : 400,
//             title : "React Class"
//         }
//         fetch('https://jsonplaceholder.typicode.com/posts', {
//             method : "POST",
//             headers : {"ContenetType" : "application/json"},
//             body: JSON.stringify(newData)
//         }) 
//         .then(res => 
//             {
//                 console.log(res.status)
//                 if(!res.ok){
//                     throw new Error(`${res.status}`)
//                 }
//             return res.json()}) 
//         .then(data => {
//         console.log(data);
//         setresMessage("Post added successfully");
//         seterrMessage("");
        
//     })
//     .catch(() => {
//         seterrMessage("Post is not added!!! There is a failure");
//         seterrMessage("");
//     })
//     }

//     const putData = () => {
//         const updateData = {
//             userId : 400,
//             title : "React Class"
//         }
//         fetch('https://jsonplaceholder.typicode.com/posts', {
//             method : "PUT",
//             headers : {"ContenetType" : "application/json"},
//             body: JSON.stringify(updateData)
//         }) 
//         .then(res => 
//             {
//                 console.log(res.status)
//                 if(!res.ok){
//                     throw new Error(`${res.status}`)
//                 }
//             return res.json()}) 
//         .then(data => {
//         console.log(data);
//         setresMessage("Post updated successfully");
//         seterrMessage("");
        
//     })
//     .catch(() => {
//         seterrMessage("Post is not added!!! There is a failure");
//         seterrMessage("");
//     })
//     }

//   return (
//     <div>
//         <h2>Fetching data</h2>
//         <button onClick = {fetchData}>Fetch data</button>
//         <button onClick={postData}>Post Data</button>
//         <button onClick={putData}>Put Data</button>
//         <p className='text-green-500'>{resMessage}</p>
//         <p className='text-red-500'>{errMessage}</p>
//         <ul>
//         {
//             posts.map((item) => {
//                     <li key={item.id}>
//                         ID : {item.id} <br />
//                         FirstName : {item.firstName} <br />
//                         LastName : {item.lastName} <br />
//                     </li>
//             })
//         }
//       </ul>

//     </div>
//   )
// }

// export default HTTPRequestComp1



import React, { useState } from 'react';

const HTTPRequestComp1 = () => {
  const [posts, setPosts] = useState([]);
  const [resMessage, setResMessage] = useState('');
  const [errMessage, setErrMessage] = useState('');

  const fetchData = () => {
    fetch('https://dummyjson.com/users')
      .then(res => res.json())
      .then(data => {
        console.log(data.users);
        setPosts(data.users);
      })
      .catch(() => setErrMessage("Failed to fetch users"));
  };

  const postData = () => {
    const newData = {
      userId: 400,
      title: "React Class"
    };

    fetch('https://jsonplaceholder.typicode.com/posts', {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(newData)
    })
      .then(res => {
        if (!res.ok) {
          throw new Error(res.status);
        }
        return res.json();
      })
      .then(data => {
        console.log(data);
        setResMessage("Post added successfully");
        setErrMessage("");
      })
      .catch(() => {
        setErrMessage("Post is not added! There is a failure");
        setResMessage("");
      });
  };

  const putData = () => {
    const updateData = {
      userId: 400,
      title: "React Class Updated"
    };

    // Updated PUT URL: PUT needs an ID
    fetch('https://jsonplaceholder.typicode.com/posts/1', {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(updateData)
    })
      .then(res => {
        if (!res.ok) {
          throw new Error(res.status);
        }
        return res.json();
      })
      .then(data => {
        console.log(data);
        setResMessage("Post updated successfully");
        setErrMessage("");
      })
      .catch(() => {
        setErrMessage("Post update failed!");
        setResMessage("");
      });
  };

  const deleteData = () => {
    const updateData = {
      userId: 400,
      title: "React Class"
    };

    // Updated PUT URL: PUT needs an ID
    fetch('https://jsonplaceholder.typicode.com/posts/1', {
      method: "DELETE",
      body: JSON.stringify(updateData),
      headers: { "Content-Type": "application/json" }
      
    })
      .then(res => {
        if (!res.ok) {
          throw new Error(res.status);
        }
        return res.json();
      })
      .then(data => {
        console.log(data);
        setResMessage("Post DELETED successfully");
        setErrMessage("");
      })
      .catch(() => {
        setErrMessage("Post delete failed!");
        setResMessage("");
      });
  };

  return (
    <div>
      <h2>Fetching data</h2>

      <button onClick={fetchData}>Fetch data</button>
      <button onClick={postData}>Post Data</button>
      <button onClick={putData}>Put Data</button>
      <button onClick={deleteData}>Delete Data</button>

      <p className='text-green-500'>{resMessage}</p>
      <p className='text-red-500'>{errMessage}</p>

      <ul>
        {posts.map(item => (
          <li key={item.id}>
            <strong>ID:</strong> {item.id}<br />
            <strong>First Name:</strong> {item.firstName}<br />
            <strong>Last Name:</strong> {item.lastName}<br />
          </li>
        ))}
      </ul>
    </div>
  );
};

export default HTTPRequestComp1;
