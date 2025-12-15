import './JSXBasics.css'

function calculateWeight(wt){
    return wt*100;
}
function click(){
    alert("hello")
}
function JSXBasics(){
    const x = 5 + 5;
    // const y = "myclass"; 

    const TV = {
    "brand" : "Sansung" ,
    "Size" : "30 inch",
    "model" : "A1C3"
    };

    const style1 = {
        color : "orange",
        backgroundColor : "grey"
    };

    return(
        <div className="myclass"> 
        <h1>I have calculated {10*5}</h1>  
        <h1>The sum is: {x}</h1>
        <h2>The calculation of weight is : {calculateWeight(5)}</h2>
        <h3>The Tv is of brand : {TV.brand} , size : {TV.Size} and model : {TV.model} </h3>
        <button onClick={click} disabled={false}>Click</button>

        <div style={style1}>
            <h2>Hello, this is child in div section</h2>
        </div>

        </div>

    )
}



export default JSXBasics
// by using {} we can access value of the jsx expression 