import CharacterCard from "./CharacterCard";
import styles from "../styles/CharacterList.module.css";

const CharacterList = ({ characters }) => {
  return (
    <div className={styles.list}>
      {characters.map((character) => (
        <CharacterCard key={character.id} character={character} />
      ))}
    </div>
  );
};

export default CharacterList;