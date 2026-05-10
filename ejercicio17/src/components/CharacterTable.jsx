// Ejercicio17 : tablas y atributos

import styles from "../styles/CharacterTable.module.css";

const CharacterTable = ({ characters }) => {
  return (
    <table className={styles.table}>
      <thead>
        <tr>
          <th>Nombre</th>
          <th>Especie</th>
          <th>Origen</th>
          <th>Ubicación</th>
        </tr>
      </thead>

      <tbody>
        {characters.map((character) => (
          <tr key={character.id}>
            <td>{character.name}</td>
            <td>{character.species}</td>
            <td>{character.origin.name}</td>
            <td>{character.location.name}</td>
          </tr>
        ))}
      </tbody>
    </table>
  );
};

export default CharacterTable;