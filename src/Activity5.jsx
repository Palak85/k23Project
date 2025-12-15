//create a button with toggle ON/OFF aand also update the status in the heading style the div section with css module
import React, { useState } from "react";
import sty from './Activity5.module.css'

function Activity5(){
    const [toggle, useToggle] = useState('ON')

    function changeEffect(){
        useToggle((preStaus) => (preStaus) == 'ON' ? 'OFF' : 'ON')
    }
    return(
        <div>
            <div className={sty.mystyle}> 
            <h1>Toggle: {toggle} </h1>
            </div>
            <button onClick={changeEffect}>Toggle {toggle == 'ON' ? 'OFF' : 'ON' }</button>
        </div>
    )
}
export default Activity5;