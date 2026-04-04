//contionary rendering is a technique in react that allows us to render different components or elements based on a certain condition. 
// It is a powerful way to create dynamic and interactive user interfaces. 
// In this example, we will create a simple component called UserGreetings that will display a welcome message if the user is logged in,
//  and a login message if the user is not logged in.
import "./UserGreetings.modules.css";
function UserGreetings(props){

    const welcomemsg = <h2 className="welcome">Welcome back! {props.username}</h2>;
    const loginmsg = <h2 className="login">Login is required</h2>;
    return(
        props.isLogged ? welcomemsg : loginmsg
    );
}
UserGreetings.defaultProps = {
    isLogged: false
}
export default UserGreetings;

