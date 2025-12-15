import React from "react";

class EventHandling1 extends React.Component{

    newFun = () => {
        alert("Ok")
    }

    render(){
        return(
            <div>
                <h1>Event handling class comoponent</h1>
                <button onClick={this.newFun}>Click</button>
            </div>
        )
    }
}