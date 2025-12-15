import React, {useState} from 'react'

const Activity3 = () => {
    const[Arr, setArr] = useState([10,20,30]);

    const addEle= () => {
        setArr(preState => [...preState, 40]) 
    }
    
    return (
        <div>
            <h2>Array elements are : {Arr.join(', ')}</h2>
            <button onClick={addEle}>Add element</button>
        </div>
    )
}

export default Activity3




