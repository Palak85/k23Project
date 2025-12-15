
//rcc -> use to create class component shortcut for template of class component
import React, { Component } from 'react'

export default class ControlledComponent extends Component {

  constructor(){
    super();
    this.state = {
      firstname : '',
      lastname : '',
      review : ''
    }
  }
  // changeFirstName = (e) => {
  //   this.setState({firstname: e.target.value})
  // }
  // changeLastName = (e) => {
  //   this.setState({lastname: e.target.value})
  // }
  // changeReview = (e) => {
  //   this.setState({review: e.target.value})
  // }

  handelInputs = (e) => {
    const {name,value} =  e.target; //e.target refire to the element in which we are doing channge
    this.setState({
      [name] : value //we use [] because my value  is changing 
    })
  }
  handelSubmit = (e) => {
    alert(`Welcome ${this.state.firstname} ${this.state.lastname} and ${this.state.review}`)
    e.preventDefault();
  }
  render() {
    return (
      <div>
        <form onSubmit={this.handelSubmit}>
          First Name: <input type="text" className="border-2 border-solid border-black"
          value = {this.state.firstname} onChange={this.handelInputs} name='firstname'/>
          {/* First Name: <input type="text" className="border-2 border-solid border-black"
          value = {this.state.firstname} onChange={this.changeFirstName}/> */}
          <br/>
          Last Name: <input type="text" className="border-2 border-solid border-black"
          value = {this.state.lastname} onChange={this.handelInputs} name='lastname'/>
          <br />
          Enter Review: <textarea className="border-2 border-solid border-black"
          value = {this.state.review} onChange={this.handelInputs} name='review'></textarea>
          <br/>
          <button>Submit Form</button>
        </form>
      </div>
    )
  }
}



