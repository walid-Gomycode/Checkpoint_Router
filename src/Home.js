import App from "./App";
import { Route, Routes } from "react-router-dom";
import Description from "./pages/Description";
import Erreur from "./pages/Erreur";

const Home = () => {
  return (
    <div>
      {/* Définition des routes */}
      <Routes>
        <Route path="/" element={<App />} />
        {/* Route dynamique */}
        <Route path="/movie/:id" element={<Description />} />
        {/* l'erreur en dernier */}
        <Route path="/*" element={<Erreur />} />
      </Routes>
    </div>
  );
};

export default Home;
