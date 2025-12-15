import React, { Component } from "react"

class TableComponent extends Component{
    render(){
        return(
            <div>
                <table border="2">
                    <th>
                        <tr>Item</tr>
                    </th>
                    <th>
                        <tr>Price</tr>
                    </th>
                    <tbody border="2">
                        <td>
                            <tr>item1</tr>
                            <tr>item2</tr>
                            <tr>item3</tr>
                        </td>
                        <td>
                            <tr>50</tr>
                            <tr>38</tr>
                            <tr>72</tr>
                        </td>
                    </tbody>
                </table>
            </div>
        )
    }
}

export default TableComponent