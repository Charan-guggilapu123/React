import Card from "./Cards/Cards.jsx";
import Button from "./Button/Button.jsx";
import Student from "./Student/Student.jsx";
import UserGreetings from "./UserGreetings/UserGreetings.jsx";
function App() {
  return (
    <>
      {/* <Card/>
      <Card/>
      <Button/> */}
      {/* <Student name="John wick" age={20} isStudent={true}/>
      <Student name="John doe" age={30} isStudent={false}/> 
      <Student name="charan" age={15} isStudent={true}/>
      <Student/> */}
      <UserGreetings username="charan" isLogged={true}/>
      <UserGreetings/>
    </>
  );
}
export default App
