import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import ControlledComponent from './FormHandling/ControlledComponent'
import ControlledComponent1 from './FormHandling/ContolledComponent1'
import ActivityForm from './FormHandling/ActivityForm'
import FormValidation from './FormHandling/FormValidation'
import HTTPRequestComp from './HTTPMETHODS/HTTPRequestComp'
import HTTPRequestComp1 from './HTTPMETHODS/HTTPRequestComp1'
import HTTPRequestAxios from './HTTPMETHODS/HTTPRequestAxios'
import ParentRouting from './Routing/ParentRouting'
import ActivityHttpRequestAxios from './HTTPMETHODS/ActivityHttpRequestAxios'
import ParentRouting2 from './Routing/ParentRouting2'
import {Provider} from 'react-redux'
// import {store} from './store.jsx'
import {store1} from './store1.jsx'
import App from './App.jsx'

// import {App} from './App.jsx'
// import NewList from './NewList.jsx' 
// import DashboardComponent from './DashboardComponent.jsx'  
// import TableComponent from './TableComponent.jsx'
// import NewComponent from './NewComponent.jsx'
// import JSXBasics from './JSXBasics.jsx'
// import UniversityClassComp from './UniversityClassComp.jsx'
// import StudentFunction from './StudentFunction.jsx'
// import CSSInline from './CSSInline.jsx'
// import CSSExternal from './CSSExternal.jsx'
// import CSSModule from './CSSModule.jsx'
// import Activity1 from './Activity1.jsx'
// import EventHandling from './EventHandling.jsx'
// import LaptopComponent from './LaptopComponent.jsx'
// import Activity2 from './Activity2.jsx'
// import WithoutUseContext from './UseContext/WithoutUseContext.jsx'
// import ProviderComp from './UseContext/ProviderComp.jsx'
// import ThemeProvider from './UseContext/ThemeProvider.jsx'
// import ParentComp from './UseCallback/ParentComp.jsx'
// import ParentTheme from './UseCallback/ParentTheme.jsx'
// import UseMemoExample from './UseMemo/UseMemoExample.jsx'
// import UseReducerExample from './UseReducer/UseReducerExample.jsx'
// import UseReducerExample1 from './UseReducer/UseReducerExample1.jsx'
// import UseRefExample1 from './UseRef/UseRefExample1.jsx'
// import UseRefExample2 from './UseRef/UseRefExample2.jsx'
// import Activity5 from './Activity5.jsx'
// import ToggleState from './UseToggle.jsx'
// import ControlledComponent from './FormHandling/ControlledComponent.jsx'

// const firstEle = <h2>This is my new element</h2>

// function Laptop(){
//   return(
//     <div>
//       <h1>This is a laptop function</h1>
//     </div>
//   )
// }

// function Box(){
//   return(
//     <div>
//       <Laptop />
//       <h1> This is a Box function</h1>
//     </div>
    
//   )
// }

// import React from 'react'
// import LaptopFunction from './LaptopFunction.jsx'
// import TailwindExample from './TailwindExample.jsx'
// import TailwindPractice from './TailwindPractice.jsx'
// import UseStateExample from './UseStateExample.jsx'
// // import Activity3 from './Activity3.jsx'
// import UseEffectExample from './UseEffectExample.jsx'
// import UncontrolledComponent from './FormHandling/UncontrolledComponent.jsx'



// class University extends React.Component{
//   render(){
//     return(
//       <div>
//         <h3>This is university class component</h3>
//       </div>
//     )
//   }
// }

// class Student extends React.Component{
//   render(){
//     //return React.createElement('div',null,"This is class component")
//     return(
//       <div> 
//       <h3>This is student class component</h3>
//       <University />
//       </div>
//     )
//   }
// }

// let modelno = 123;
// let config = {
//   ram : 8,
//   ssd : 256
// }

// let version = [1.1,1.2,1.3];

// let foodsList = [
//   {dish: "Pizza", place: "Italian"},
//   {dish: "Noodles", place: "Chinese"},
//   {dish: "Pav Bhaji", place: "Indian"}
// ];

createRoot(document.getElementById('root')).render(
  // <StrictMode>
    // {/* <App /> */}
    // {/* {firstEle}
    // <NewList />
    // <DashboardComponent />
    // <TableComponent />
    // <NewComponent />
    // <JSXBasics />
    // <Box />
    // <Student /> */}
    // {/* <LaptopFunction brand = "Dell" color = "Grey" year = {2025} model = {modelno} con = {config} versions = {version}/> */}
    // {/* <LaptopFunction brand = "HP" color = "Silver" /> */}
    // {/* <UniversityClassComp name = "LPU" /> */}

    // {/* <StudentFunction name = "palak" state = "bihar" age={83} course = "React JS"/> */}
    //  <CSSInline />
    // <CSSExternal />
    // {/* <CSSModule /> */}
    // {/* <Activity1 foods={foodsList} /> */}
    //   {/* <TailwindExample /> */}
    //   {/* <TailwindPractice />
    //   <EventHandling /> */}
    //   {/* <LaptopComponent />
    //   <Activity2 /> */}
      // <UseStateExample /> 
      // <useToggle />
    //   {/* <Activity3 /> */}
      //  <UseEffectExample /> 
    //   {/* <Activity4 /> */}
      //  <WithoutUseContext />
    //   <ProviderComp />
    //   <ThemeProvider /> 
      // <ParentComp />
      // <ParentTheme />
      // <UseMemoExample />
      // <UseReducerExample />
      // <UseReducerExample1 />
      // <UseRefExample1 />
      // <UseRefExample2 />
      // <Activity5 />
      // <ToggleState />
      // <ControlledComponent />
      // <ControlledComponent/>
      // <ControlledComponent1/>
      // <ActivityForm/>
      // <FormValidation />
      // <UncontrolledComponent />
      // <HTTPRequestComp />
      // <HTTPRequestComp1 />
      // <HTTPRequestAxios />
      // <ParentRouting />
      // <ActivityHttpRequestAxios />
        // <ParentRouting2 />
        <Provider store={store1}>
          <App />
        </Provider>
  // {/* </StrictMode>, */}
)
//strictMode keep track of error