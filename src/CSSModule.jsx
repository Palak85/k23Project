import sty from './CSSModule.module.css'
import sty1 from './CSSModule1.module.css'

console.log(sty)
console.log(sty1)

function CSSModule(){
    return(
        <div className={sty1.mystyle}>
            <h1>This is css module example</h1>
        </div>
    )
}

export default CSSModule;