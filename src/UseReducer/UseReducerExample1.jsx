import React, { useReducer } from 'react'

const UseReducerExample1 = () => {
    const initialCartState = {count : 0}
    
    const reducerCart = (state, action) => {
        switch(action.type){
            case 'addcart':
                return {count : state.count + 1};
            case 'removecart':
                return {count: state.count <= 0 ? 0 : state.count - 1};
            case 'resetcart':
                return initialCartState;
            default:
                return state;
        }
    }
    const [cartState, dispatchCart] = useReducer(reducerCart, initialCartState)

    const initialDiscountState = {discount : ''}
    const reducerDiscount = (state, action) => {
        switch(action.type){
            case 'applydiscount':
                return {discount: 'applied'};
            case 'removediscount':
                return {discount: 'removed'};
            case 'resetdiscount':
                return initialDiscountState;
            default:
                return state;
        }
    }
    const [discountState, dispatchDiscount] = useReducer(reducerDiscount, initialDiscountState)
  return (
    <div>
      <h2>Cart : {cartState.count}</h2>
      <button onClick={() => dispatchCart({type : 'addcart'})}>Add to cart</button>
      <button onClick={() => dispatchCart({type : 'removecart'})}>Remove from cart</button>
      <button onClick={() => dispatchCart({type : 'resetcart'})}>Reset cart</button>

      <h2>Discount : {discountState.discount}</h2>
      <button onClick={() => dispatchDiscount({type : 'applydiscount'})}>Add Discount</button>
      <button onClick={() => dispatchDiscount({type : 'removediscount'})}>Remove Discount</button>
      <button onClick={() => dispatchDiscount({type : 'resetdiscount'})}>Reset Discount</button>
    </div>
  )
}

export default UseReducerExample1
