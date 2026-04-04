import hero from '../assets/hero.png';
import styles from './Cards.module.css';
function Card(){
    return(
        <div className={styles.cards}>
            <img className={styles['card-image']} src={hero} alt="profile picture"></img>
            <h2 className={styles['card-title']}>hello</h2>
        </div>
    );
}

export default Card;