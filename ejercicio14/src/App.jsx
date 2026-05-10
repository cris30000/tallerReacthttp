// src/App.jsx

import {
  BrowserRouter,
  Routes,
  Route,
} from "react-router-dom";

import Characters
from "./pages/Characters";

import CharacterDetail
from "./pages/CharacterDetail";

function App() {

  return (

    <BrowserRouter>

      <Routes>

        {/* LISTADO */}
        <Route
          path="/"
          element={<Characters />}
        />

        {/* DETALLE */}
        <Route
          path="/personaje/:id"
          element={<CharacterDetail />}
        />

      </Routes>

    </BrowserRouter>
  );
}

export default App;