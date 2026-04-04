import styles from './Button.module.css';
function Button(){
    // Inline styling
    // module CSS
    //external CSS
    const stylesheet = {
        button: {
            backgroundColor: '#007bff',
            color: '#fff',
        }
    };
    return(
        <>
        <button style={stylesheet.button}>Click me</button>
        <button className={styles.button}>Click me</button>
        </>
    );
}
export default Button;