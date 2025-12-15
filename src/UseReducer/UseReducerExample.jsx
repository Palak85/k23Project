import React, { useReducer } from 'react'

const UseReducerExample = () => {

    const initialCountState = 0;
    const reducerCount = (state, action) => {
        switch(action){
            case `Increment`:
                return state + 1;
            case `Decrement`:
                return state - 1;
            case `Reset` :
                return initialCountState;
            default:
                return state;
        }
    }

    const [countState, dispatchCount] = useReducer(reducerCount, initialCountState)
    
  return (
    <div>
      <h1>Value : {countState}</h1>
      <button onClick={()=>dispatchCount(`Increment`)}>Increase</button>
      <button onClick={()=>dispatchCount(`Decrement`)}>Decrease</button>
      <button onClick={()=>dispatchCount(`Reset`)}>Reset</button>
    </div>
  )
}

export default UseReducerExample
