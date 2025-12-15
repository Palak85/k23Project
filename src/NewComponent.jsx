import React from "react"

class NewComponent extends React.Component{
    render(){
        // return React.createElement('h3',{style:{color:'green'}},'This heading created using create element method')
        return React.createElement('div',{style:{background:'yellow'}}, React.createElement('h1',{style:{color:'purple'}},"This is new heading inside div"))
    }
}
export default NewComponent