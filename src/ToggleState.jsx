//create a button with toggle ON/OFF aand also update the status in the heading style the div section with css module
import React, { useState } from "react";
import useToggle from './UseToggle'

function ToggleState(){
    // const [toggle, useToggle] = useState('ON')

    // function changeEffect(){
    //     useToggle((preStaus) => (preStaus) == 'ON' ? 'OFF' : 'ON')
    // }
    const [toggle, changeToggle] = useToggle();
    return(
        <div>
            <div> 
            <h1>Toggle: {toggle} </h1>
            </div>
            <button onClick={changeToggle}>Toggle {toggle == 'ON' ? 'OFF' : 'ON' }</button>
        </div>
    )
}
export default ToggleState;