import './CSSExternal.css'
// import './CSSExternal1.css' //the file which is imported last will override all file

const mystyle = {
    color : "blue",
    backgroundColor : "yellowgreen",
    border : "2px solid red",
    borderRadius : "10px"
}

function CSSInline(){
    return(
        // <div style = {mystyle}>
        //     <h1>This is Inline CSS Example</h1>
        // </div>

        // we can use external css in other files also without importing only iporting once in any file because it get imported globally
        <div className="container">  
            <h1>This is new style</h1>
        </div>
    )
}

export default CSSInline;