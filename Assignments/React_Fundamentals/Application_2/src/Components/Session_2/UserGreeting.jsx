// function UserGreeting(props) {
//     return (
//         <div>Hello, {props.username}</div>
//     )
// }
// export default UserGreeting;


import { Component } from "react";
export default class UserGreeting extends Component {
    render() {
        return (
            <div>Hello, {this.props.username}</div>
        )
    }
}

