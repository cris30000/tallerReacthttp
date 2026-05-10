import { Routes, Route, Navigate } from "react-router-dom";
import Navbar from "./components/Navbar";

import DashboardPage from "./pages/DashboardPage";
import CharactersPage from "./pages/CharactersPage";
import CharacterDetailPage from "./pages/CharacterDetailPage";
import EpisodesPage from "./pages/EpisodesPage";
import EpisodeDetailPage from "./pages/EpisodeDetailPage";
import RandomCharacterPage from "./pages/RandomCharacterPage";
import FilteredCharactersPage from "./pages/FilteredCharactersPage";

function App() {
  return (
    <>
      <Navbar />

      <Routes>
        <Route path="/" element={<Navigate to="/dashboard" />} />

        <Route path="/dashboard" element={<DashboardPage />} />

        <Route path="/personajes" element={<CharactersPage />} />
        <Route path="/personajes/:id" element={<CharacterDetailPage />} />

        <Route path="/episodios" element={<EpisodesPage />} />
        <Route path="/episodios/:id" element={<EpisodeDetailPage />} />

        <Route path="*" element={<h2>404 - Página no encontrada</h2>} />
        <Route path="/random" element={<RandomCharacterPage />} />
        <Route path="/filtros" element={<FilteredCharactersPage />} />
      </Routes>
    </>
  );
}

export default App;