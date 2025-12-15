function LaptopFunction(props){
    return(
        <div>
            <h1>This is laptop function component</h1>
            <p>The color of laptop is {props.color} and the brand is {props.brand}</p>
            <p>The laptop is manufactures in year {props.year} and model number is {props.model}</p>
            <p>The laptop is of ram {props.con.ram} and of SSD {props.con.ssd} </p>
            <p>The laptop version is of {props.versions[0]} , {props.versions[1]} and {props.versions[2]} </p>
        </div>
    )
}

export default LaptopFunction;