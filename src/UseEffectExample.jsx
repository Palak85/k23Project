// useEffect hook :- for any side efects we want after our component is render on page
//eg :- clikc on button i want data should be fetched 
//to get data from API we can use
// 3 cycle :- initialization -> mounting -> updating -> unmouting(disconnect component from doc)
//mouting :- component added to doc . first when page render component automatically mounted
//uef :- short cut o get template for use Efect

//[] :- mounting will be restricted and apper only once 

import React, { useState, useEffect} from 'react'

const UseEffectExample = () => {
    const [Like, setLike] = useState(0);
    const [value,setvalue] = useState("React");

    useEffect(() => {
        console.log("The compnent is mounted", Like)
        return () => console.log("The component is unmounted", Like) //unmouting 
    },[Like]); //[]  empty array :- is dependency array , adding empty array moutning will be done single time but without it mounting will be done
    //multiple time whenever button is clicked


    const changeLike = () => {
        setLike((pre)=> pre + 1);
    }

    const changeValue = () => {
        setvalue(() => {return "java"});
    }
  return (
    <div>
      <h1>Likes : {Like} and Value : {value}</h1>
        <button onClick = {changeLike}>Like</button>
        <button onClick={changeValue}>Value</button>
    </div>
  )
}

export default UseEffectExample
