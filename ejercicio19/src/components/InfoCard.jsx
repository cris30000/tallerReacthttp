// Ejercicio 19 y 20



import styles from "../styles/InfoCard.module.css";
import useCountUp from "../hooks/useCountUp";

const InfoCard = ({ title, value, icon: Icon, colorClass }) => {
  const animatedValue = useCountUp(value, 1000);

  return (
    <div className={`${styles.card} ${styles[colorClass]}`}>
      <div className={styles.icon}>
        <Icon size={50} />
      </div>

      <h2>{title}</h2>
      <p>{animatedValue}</p>
    </div>
  );
};

export default InfoCard;