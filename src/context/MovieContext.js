// ThemeContext.js
import { createContext, useContext, useEffect, useState } from "react";
import { moviesData } from "../moviesData";

const MovieContext = createContext();

const MovieProvider = ({ children }) => {
  ///// Fonction pour récupérer les films depuis le localStorage
  const moviesStorage = () => {
    const moviesSaved = localStorage.getItem("movies");
    return moviesSaved ? JSON.parse(moviesSaved) : moviesData;
  };

  ////// État global des films : initialisé avec les films du localStorage ou moviesData
  const [movies, setMovies] = useState(moviesStorage);

  ///// Sauvegarder les films dans le localStorage à chaque mise à jour de l'état movies
  useEffect(() => {
    localStorage.setItem("movies", JSON.stringify(movies));
  }, [movies]);

  ///// Fournir les films et la fonction de mise à jour aux composants enfants
  return (
    <MovieContext.Provider value={{ movies, setMovies }}>
      {children}
    </MovieContext.Provider>
  );
};

export const useMovies = () => useContext(MovieContext);

export default MovieProvider;
