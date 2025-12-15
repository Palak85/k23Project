// //useState :- hooks we can store value and update the state 

// //in class component we use with object but in case of function component we can use state with anything

// import React, {useState} from 'react'

// const UseStateExample = () => {
//     const[count, setCount] = useState(0);

//     const incre = () =>{
//         setCount((preVal) => {
//             return (preVal+1);
//         })
//     }

//     const decre = () => {
//         setCount(preVal => preVal-1);
//     }
//   return (
//     <div>
//       <h1>Count : {count}</h1>
//       {/* <button onClick={() => incre()}>Increment</button> */}
//       <button onClick={() => setCount(preVal => preVal+1)}>Increment</button>
//       <button onClick={decre}>Decrement</button>
//     </div>
//   )
// }

// export default UseStateExample

//usf :- shocrtcut to create template of useState


import React, {useState} from 'react'

const UseStateExample = () => {
    const[led, setled] = useState({
        brand : "abc",
        color : "black",
        price : "25k"
    });

    const changeColor= () => {
        setled((preState) => {
            return ({...preState, color: "silver"}) // preState will store other two value
        })
    }
    return (
        <div>
            <h2>My led is of brand {led.brand} and colour is {led.color}. The price of led is {led.price}.</h2>
            <button onClick={changeColor}>Change colour</button>
        </div>
    )
}

export default UseStateExample




