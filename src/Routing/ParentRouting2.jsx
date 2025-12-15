import React, {BrowserRouter, Routes, Route} from 'react'
import Home1 from './Home1'
import ProductDetails from './ProductDetails'


const ParentRouting2 = () => {
  return (
    <div>
      <BrowserRouter>
      <Routes>
        <Route path="/" element = {<Home1 />}> </Route>
        <Route path="/product" element = {<ProductDetails />}> </Route>
      </Routes>
      </BrowserRouter>
    </div>
  )
}

export default ParentRouting2
