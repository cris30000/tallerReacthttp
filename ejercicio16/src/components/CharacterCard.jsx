
//Ejercicio 16  crear filtros 

import styles from "../styles/CharacterCard.module.css";

const CharacterCard = ({ character }) => {
  return (
    <div className={styles.card}>
      <img src={character.image} alt={character.name} />
      <h3>{character.name}</h3>
      <p>
        <b>Status:</b> {character.status}
      </p>
      <p>
        <b>Gender:</b> {character.gender}
      </p>
    </div>
  );
};

export default CharacterCard;