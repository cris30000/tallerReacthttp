import { Routes, Route, Navigate } from "react-router-dom";
import Navbar from "./components/Navbar";

import CharactersPage from "./pages/CharactersPage";
import CharacterDetailPage from "./pages/CharacterDetailPage";
import EpisodesPage from "./pages/EpisodesPage";
import EpisodeDetailPage from "./pages/EpisodeDetailPage";

function App() {
  return (
    <>
      <Navbar />

      <Routes>
        <Route path="/" element={<Navigate to="/personajes" />} />

        <Route path="/personajes" element={<CharactersPage />} />
        <Route path="/personajes/:id" element={<CharacterDetailPage />} />

        <Route path="/episodios" element={<EpisodesPage />} />
        <Route path="/episodios/:id" element={<EpisodeDetailPage />} />

        <Route path="*" element={<h2>404 - Página no encontrada</h2>} />
      </Routes>
    </>
  );
}

export default App;