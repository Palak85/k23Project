//destructuring

//1st way

// function StudentFunction({age,course,...rest}){
//     return(
//         <div>
//             <h1>My age is {age} and course is {course}, Name is {rest.name}</h1>

//         </div>
//     )
// }

//2nd way
function StudentFunction(props){
    const{age, course} = props
    return(
        <div>
            <h1>My age is {age} and course is {course}</h1>

        </div>
    )
}
export default StudentFunction;

