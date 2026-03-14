import { useState } from "react";
import "./App.css";
function App() {
  const [movies, setMovies] = useState([]);
  const [title, setTitle] = useState("");
  const [genre, setGenre] = useState("Action");
  const [filter, setFilter] = useState("All");

  const addMovie = (e) => {
    e.preventDefault();
    if (!title.trim()) return;

    const newMovie = {
      id: Date.now().toString(),
      title: title,
      genre: genre,
      watched: false,
    };

    setMovies([...movies, newMovie]);
    setTitle("");
  };

  const toggleWatched = (id) => {
    const updatedMovies = movies.map((movie) =>
      movie.id === id ? { ...movie, watched: !movie.watched } : movie
    );
    setMovies(updatedMovies);
  };

  const deleteMovie = (id) => {
    const updatedMovies = movies.filter((movie) => movie.id !== id);
    setMovies(updatedMovies);
  };

  const filteredMovies = movies.filter((movie) => {
    if (filter === "Watched") return movie.watched;
    if (filter === "Unwatched") return !movie.watched;
    return true;
  });

  const totalMovies = movies.length;
  const watchedCount = movies.filter((m) => m.watched).length;
  const unwatchedCount = movies.filter((m) => !m.watched).length;

  return (
    <div style={{ padding: "20px" }}>
      <h1>Movie Watchlist</h1>

      <form onSubmit={addMovie}>
        <input
          type="text"
          placeholder="Movie title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />

        <select value={genre} onChange={(e) => setGenre(e.target.value)}>
          <option>Action</option>
          <option>Drama</option>
          <option>Comedy</option>
          <option>Horror</option>
        </select>

        <button type="submit">Add Movie</button>
      </form>

      <div style={{ marginTop: "20px" }}>
        <button onClick={() => setFilter("All")}>All</button>
        <button onClick={() => setFilter("Watched")}>Watched</button>
        <button onClick={() => setFilter("Unwatched")}>Unwatched</button>
      </div>

      <div style={{ marginTop: "20px" }}>
        <p>Total Movies: {totalMovies}</p>
        <p>Watched: {watchedCount}</p>
        <p>Unwatched: {unwatchedCount}</p>
      </div>

      {filteredMovies.length === 0 && <p>No movies found. Add one!</p>}

      {watchedCount === totalMovies && totalMovies > 0 && (
        <p>You watched everything!</p>
      )}

      <ul>
        {filteredMovies.map((movie) => (
          <li key={movie.id}>
            <strong>{movie.title}</strong> - {movie.genre} -{" "}
            {movie.watched ? "Watched" : "Unwatched"}
            <button onClick={() => toggleWatched(movie.id)}>
              Toggle Watched
            </button>
            <button onClick={() => deleteMovie(movie.id)}>Delete</button>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default App;
