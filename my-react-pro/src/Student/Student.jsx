// props = read-only properties, are a way to pass data from a parent component to a child component in React.


//propTypes = a mechanism that ensures that
// the components receive the correct type of props 
// and helps in catching bugs and improving code quality.
import styles from "./Student.module.css";
function Student(props){
    return(
        <div className={styles.student}>
            <p>Name : {props.name}</p>
            <p>Age : {props.age}</p>
            <p>Student : {props.isStudent ? "Yes" : "No"}</p>
        </div>
    )
}
Student.defaultProps = {
    name: "Unknown",
    age: 0,
    isStudent: false,
}

export default Student;