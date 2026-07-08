import { useEffect } from "react";
import { Route, Routes, useLocation } from "react-router-dom";
import { HomePage } from "./components/pages/HomePage";
import { ArcPage } from "./components/pages/ArcPage";
import { CharacterPage } from "./components/pages/CharacterPage";
import { IslandPage } from "./components/pages/IslandPage";

function App() {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo({ top: 0, left: 0 });
  }, [pathname]);

  return (
    <Routes>
      <Route path="/" element={<HomePage />} />
      <Route path="/arcs/:id" element={<ArcPage />} />
      <Route path="/crew/:id" element={<CharacterPage />} />
      <Route path="/islands/:id" element={<IslandPage />} />
    </Routes>
  );
}

export default App;
