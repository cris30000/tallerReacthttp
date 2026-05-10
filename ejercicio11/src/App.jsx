// src/App.jsx

import {
  BrowserRouter,
  Routes,
  Route,
} from "react-router-dom";

import ListadoComponent
from "./pages/ListadoComponent";

import DetalleComponent
from "./pages/DetalleComponent";

function App() {

  return (

    <BrowserRouter>

      <Routes>

        <Route
          path="/"
          element={<ListadoComponent />}
        />

        <Route
          path="/detalle/:id"
          element={<DetalleComponent />}
        />

      </Routes>

    </BrowserRouter>
  );
}

export default App;