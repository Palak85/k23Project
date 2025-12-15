
import React, { useState } from "react";


function useToggle(){
    const [toggle, setToggle] = useState('ON')

    function changeToggle(){
        setToggle((toggle) => (toggle === 'ON' ? 'OFF' : 'ON'))
    }
    return[toggle, changeToggle];
}
export default useToggle;