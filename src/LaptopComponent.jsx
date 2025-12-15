import React from "react";

class LaptopComponent extends React.Component{

    constructor(){
        super()
        this.state = {
            brand : "Dell",
            processor : "P1",
            color : "Gray"
        }; //this.state -> to hold properties and its from React.Component
    }

    changecolor = () => {
        this.setState({color:"Silver"})
    }

    render(){
        return(
            <div>
                <h2>The laptop is of {this.state.brand} brand and color is {this.state.color}</h2>
                <button onClick={this.changecolor}>change color</button>
                <h2></h2>
            </div>
        )
    }
}

export default LaptopComponent;

