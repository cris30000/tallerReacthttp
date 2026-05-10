// src/App.jsx

import SearchCharacters from "./components/SearchCharacters";
import Characters from "./components/Characters";


function App() {

  return (

    <div>

      {/* BUSCADOR */}
      <SearchCharacters />

      {/* TODOS LOS PERSONAJES */}
      <Characters />

    </div>
  );
}

export default App;